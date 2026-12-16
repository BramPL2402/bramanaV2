use tauri::{
    menu::{Menu, MenuItem},
    tray::{TrayIconBuilder, TrayIconEvent},
    Manager, Runtime, WebviewWindowBuilder,
};
use tauri_plugin_fs::FsExt;
use tauri_plugin_store::StoreExt;
use tauri_plugin_sql::{Migration, MigrationKind};
use std::sync::Mutex;

struct AppState {
    db_path: Mutex<Option<String>>,
}

fn main() {
    let context = tauri::generate_context!();

    // Migraciones SQLite para datos locales
    let migrations = vec![
        Migration {
            version: 1,
            description: "create_initial_tables",
            sql: include_str!("../migrations/001_initial.sql"),
            kind: MigrationKind::Up,
        },
    ];

    tauri::Builder::default()
        .plugin(
            tauri_plugin_sql::Builder::default()
                .add_migrations("sqlite:bramana.db", migrations)
                .build(),
        )
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_store::Builder::new().build())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(tauri_plugin_global_shortcut::init())
        .plugin(tauri_plugin_positioner::init())
        .plugin(tauri_plugin_process::init())
        .manage(AppState {
            db_path: Mutex::new(None),
        })
        .invoke_handler(tauri::generate_handler![
            // Sistema de archivos local
            read_local_file,
            write_local_file,
            delete_local_file,
            list_local_dir,
            // Cifrado local (PIN)
            encrypt_data,
            decrypt_data,
            hash_pin,
            verify_pin,
            // Base de datos local (SQLite)
            db_query,
            db_execute,
            // Ventana
            show_window,
            hide_window,
            minimize_window,
            maximize_window,
            close_window,
            // Notificaciones
            send_notification,
            // Portapapeles
            copy_to_clipboard,
            paste_from_clipboard,
            // Sistema
            get_app_version,
            get_platform,
            open_external,
        ])
        .setup(|app| {
            // Configurar icono de bandeja
            let show_item = MenuItem::with_id(app, "show", "Mostrar Bramana", true, None::<&str>)?;
            let quit_item = MenuItem::with_id(app, "quit", "Salir", true, None::<&str>)?;
            let menu = Menu::with_items(app, &[&show_item, &quit_item])?;

            TrayIconBuilder::with_id("main")
                .icon(app.default_window_icon().unwrap().clone())
                .menu(&menu)
                .on_tray_icon_event(|tray, event| {
                    if let TrayIconEvent::Click { .. } = event {
                        let app = tray.app_handle();
                        if let Some(window) = app.get_webview_window("main") {
                            let _ = window.show();
                            let _ = window.set_focus();
                        }
                    }
                })
                .on_menu_event(|app, event| match event.id.as_ref() {
                    "show" => {
                        if let Some(window) = app.get_webview_window("main") {
                            let _ = window.show();
                            let _ = window.set_focus();
                        }
                    }
                    "quit" => {
                        app.exit(0);
                    }
                    _ => {}
                })
                .build(app)?;

            // Ocultar ventana al cerrar (minimizar a bandeja)
            if let Some(window) = app.get_webview_window("main") {
                let app_handle = app.handle().clone();
                window.on_window_event(move |event| {
                    if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                        api.prevent_close();
                        let _ = window.hide();
                    }
                });
            }

            Ok(())
        })
        .run(context)
        .expect("error while running tauri application");
}

// ── Comandos de sistema de archivos ──

#[tauri::command]
async fn read_local_file(path: String) -> Result<String, String> {
    tokio::fs::read_to_string(&path).await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn write_local_file(path: String, content: String) -> Result<(), String> {
    if let Some(parent) = std::path::Path::new(&path).parent() {
        tokio::fs::create_dir_all(parent).await.map_err(|e| e.to_string())?;
    }
    tokio::fs::write(&path, content).await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn delete_local_file(path: String) -> Result<(), String> {
    tokio::fs::remove_file(&path).await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn list_local_dir(path: String) -> Result<Vec<String>, String> {
    let mut entries = tokio::fs::read_dir(&path).await.map_err(|e| e.to_string())?;
    let mut files = Vec::new();
    while let Some(entry) = entries.next_entry().await.map_err(|e| e.to_string())? {
        files.push(entry.file_name().to_string_lossy().to_string());
    }
    Ok(files)
}

// ── Cifrado local (Web Crypto API compatible) ──

use base64::{engine::general_purpose::STANDARD as BASE64, Engine as _};

#[tauri::command]
async fn encrypt_data(plaintext: String, pin: String) -> Result<String, String> {
    // Derivar clave del PIN usando PBKDF2 (compatible con Web Crypto)
    let salt = generate_salt();
    let key = derive_key(&pin, &salt).await?;
    let iv = generate_iv();
    let ciphertext = aes_gcm_encrypt(&plaintext, &key, &iv).await?;
    let combined = combine_salt_iv_ciphertext(&salt, &iv, &ciphertext);
    Ok(BASE64.encode(combined))
}

#[tauri::command]
async fn decrypt_data(ciphertext_b64: String, pin: String) -> Result<String, String> {
    let combined = BASE64.decode(ciphertext_b64).map_err(|e| e.to_string())?;
    let (salt, iv, ciphertext) = split_salt_iv_ciphertext(&combined)?;
    let key = derive_key(&pin, &salt).await?;
    let plaintext = aes_gcm_decrypt(&ciphertext, &key, &iv).await?;
    Ok(plaintext)
}

#[tauri::command]
async fn hash_pin(pin: String) -> Result<(String, String), String> {
    let salt = generate_salt();
    let key = derive_key(&pin, &salt).await?;
    let raw = export_key(&key).await?;
    let hash = hex::encode(&raw);
    Ok((hash, BASE64.encode(salt)))
}

#[tauri::command]
async fn verify_pin(pin: String, stored_hash: String, stored_salt_b64: String) -> Result<bool, String> {
    let salt = BASE64.decode(stored_salt_b64).map_err(|e| e.to_string())?;
    let key = derive_key(&pin, &salt).await?;
    let raw = export_key(&key).await?;
    let hash = hex::encode(&raw);
    Ok(hash == stored_hash)
}

async fn derive_key(pin: &str, salt: &[u8]) -> Result<Vec<u8>, String> {
    use ring::pbkdf2;
    use ring::rand::SystemRandom;
    let mut key = vec![0u8; 32];
    pbkdf2::derive(
        pbkdf2::PBKDF2_HMAC_SHA256,
        std::num::NonZeroU32::new(100000).unwrap(),
        salt,
        pin.as_bytes(),
        &mut key,
    );
    Ok(key)
}

async fn export_key(key: &[u8]) -> Result<Vec<u8>, String> {
    Ok(key.to_vec())
}

async fn aes_gcm_encrypt(plaintext: &str, key: &[u8], iv: &[u8]) -> Result<Vec<u8>, String> {
    use ring::aead;
    let key = aead::LessSafeKey::new(aead::UnboundKey::new(&aead::AES_256_GCM, key).map_err(|e| e.to_string())?);
    let mut data = plaintext.as_bytes().to_vec();
    key.seal_in_place_append_tag(aead::Nonce::try_assume_unique_for_key(iv).map_err(|e| e.to_string()), aead::Aad::empty(), &mut data)
        .map_err(|e| e.to_string())?;
    Ok(data)
}

async fn aes_gcm_decrypt(ciphertext: &[u8], key: &[u8], iv: &[u8]) -> Result<String, String> {
    use ring::aead;
    let key = aead::LessSafeKey::new(aead::UnboundKey::new(&aead::AES_256_GCM, key).map_err(|e| e.to_string())?);
    let mut data = ciphertext.to_vec();
    let plaintext = key.open_in_place(aead::Nonce::try_assume_unique_for_key(iv).map_err(|e| e.to_string()), aead::Aad::empty(), &mut data)
        .map_err(|e| e.to_string())?;
    String::from_utf8(plaintext.to_vec()).map_err(|e| e.to_string())
}

fn generate_salt() -> Vec<u8> {
    use ring::rand::{SecureRandom, SystemRandom};
    let mut salt = vec![0u8; 16];
    SystemRandom::new().fill(&mut salt).unwrap();
    salt
}

fn generate_iv() -> Vec<u8> {
    use ring::rand::{SecureRandom, SystemRandom};
    let mut iv = vec![0u8; 12];
    SystemRandom::new().fill(&mut iv).unwrap();
    iv
}

fn combine_salt_iv_ciphertext(salt: &[u8], iv: &[u8], ciphertext: &[u8]) -> Vec<u8> {
    let mut combined = Vec::with_capacity(salt.len() + iv.len() + ciphertext.len());
    combined.extend_from_slice(salt);
    combined.extend_from_slice(iv);
    combined.extend_from_slice(ciphertext);
    combined
}

fn split_salt_iv_ciphertext(combined: &[u8]) -> Result<(Vec<u8>, Vec<u8>, Vec<u8>), String> {
    if combined.len() < 28 {
        return Err("Datos de cifrado inválidos".to_string());
    }
    let salt = combined[0..16].to_vec();
    let iv = combined[16..28].to_vec();
    let ciphertext = combined[28..].to_vec();
    Ok((salt, iv, ciphertext))
}

// ── Base de datos local ──

#[tauri::command]
async fn db_query<R: tauri::Runtime>(app: tauri::AppHandle<R>, sql: String, params: Vec<serde_json::Value>) -> Result<Vec<serde_json::Value>, String> {
    let db = app.sql("sqlite:bramana.db").map_err(|e| e.to_string())?;
    let mut stmt = db.prepare(&sql).map_err(|e| e.to_string())?;
    let mut rows = Vec::new();
    for param in params {
        stmt = stmt.bind(&[param]).map_err(|e| e.to_string())?;
    }
    let result = stmt.query().map_err(|e| e.to_string())?;
    for row in result {
        rows.push(serde_json::to_value(row).map_err(|e| e.to_string())?);
    }
    Ok(rows)
}

#[tauri::command]
async fn db_execute<R: tauri::Runtime>(app: tauri::AppHandle<R>, sql: String, params: Vec<serde_json::Value>) -> Result<u64, String> {
    let db = app.sql("sqlite:bramana.db").map_err(|e| e.to_string())?;
    let mut stmt = db.prepare(&sql).map_err(|e| e.to_string())?;
    for param in params {
        stmt = stmt.bind(&[param]).map_err(|e| e.to_string())?;
    }
    stmt.execute().map_err(|e| e.to_string())
}

// ── Ventana ──

#[tauri::command]
async fn show_window<R: tauri::Runtime>(app: tauri::AppHandle<R>) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("main") {
        window.show().map_err(|e| e.to_string())?;
        window.set_focus().map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
async fn hide_window<R: tauri::Runtime>(app: tauri::AppHandle<R>) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("main") {
        window.hide().map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
async fn minimize_window<R: tauri::Runtime>(app: tauri::AppHandle<R>) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("main") {
        window.minimize().map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
async fn maximize_window<R: tauri::Runtime>(app: tauri::AppHandle<R>) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("main") {
        if window.is_maximized().unwrap_or(false) {
            window.unmaximize().map_err(|e| e.to_string())?;
        } else {
            window.maximize().map_err(|e| e.to_string())?;
        }
    }
    Ok(())
}

#[tauri::command]
async fn close_window<R: tauri::Runtime>(app: tauri::AppHandle<R>) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("main") {
        window.close().map_err(|e| e.to_string())?;
    }
    Ok(())
}

// ── Notificaciones ──

#[tauri::command]
async fn send_notification<R: tauri::Runtime>(app: tauri::AppHandle<R>, title: String, body: String) -> Result<(), String> {
    tauri_plugin_notification::Notification::new()
        .title(&title)
        .body(&body)
        .show()
        .map_err(|e| e.to_string())
}

// ── Portapapeles ──

#[tauri::command]
async fn copy_to_clipboard<R: tauri::Runtime>(app: tauri::AppHandle<R>, text: String) -> Result<(), String> {
    app.clipboard().write_text(text).map_err(|e| e.to_string())
}

#[tauri::command]
async fn paste_from_clipboard<R: tauri::Runtime>(app: tauri::AppHandle<R>) -> Result<String, String> {
    app.clipboard().read_text().map_err(|e| e.to_string())
}

// ── Sistema ──

#[tauri::command]
fn get_app_version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}

#[tauri::command]
fn get_platform() -> String {
    std::env::consts::OS.to_string()
}

#[tauri::command]
async fn open_external(url: String) -> Result<(), String> {
    tauri_plugin_shell::process::Command::new("open")
        .arg(&url)
        .spawn()
        .map_err(|e| e.to_string())?;
    Ok(())
}