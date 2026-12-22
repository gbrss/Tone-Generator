<div align="center">

<a href="https://kadmiel.cl/tone-generator/"><img src="public/og-v2.png" alt="Generador de tonos" width="100%"></a>

# Generador de tonos

**Cualquier frecuencia entre 1 Hz y 22.000 Hz, directo en tu navegador.**<br>
Gratis, sin registro, instalable y funciona sin conexión.

[![Abrir la app](https://img.shields.io/badge/▶_Abrir_la_app-kadmiel.cl%2Ftone--generator-6d5cf6?style=for-the-badge)](https://kadmiel.cl/tone-generator/)

![Versión](https://img.shields.io/badge/versión-1.1.0-a78bfa)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-2dd4bf)](LICENSE)
![Astro 7](https://img.shields.io/badge/Astro-7-ff5d01?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-instalable-5a0fc8?logo=pwa&logoColor=white)

[Características](#-características) · [Capturas](#-capturas) · [Guía de uso](#-guía-de-uso) · [Desarrollo](#-desarrollo) · [Arquitectura](#-arquitectura) · [Despliegue](#-despliegue)

</div>

---

## ✨ Características

| | |
| --- | --- |
| 🎚️ **Control preciso** | Deslizador logarítmico, campo con hasta 3 decimales, botones ±1 Hz, ×½ y ×2 |
| 🌊 **Cuatro ondas** | Sinusoidal, cuadrada, diente de sierra y triangular |
| 🎛️ **Múltiples tonos** | Hasta 16 a la vez, con volumen y balance izquierda/derecha propios |
| 🥁 **Batido y binaural** | Crea el par de tonos a partir de una frecuencia base y una diferencia |
| 📈 **Gráfico en vivo** | Osciloscopio y analizador de espectro |
| 🎵 **Notas musicales** | Selector de nota y octava, La4 = 440 o 432 Hz, desviación en cents |
| 🔁 **Barrido** | Logarítmico o lineal, de 1 a 600 s, con repetición |
| 💾 **Exportar WAV** | Tono, barrido o mezcla en 16 bits y 48 kHz |
| 🔗 **Enlaces compartibles** | La configuración viaja en la URL |
| 📲 **PWA** | Se instala en el teléfono o el computador y funciona sin internet |
| 🌗 **Tema automático** | Claro u oscuro según tu sistema |
| 🔒 **Privado** | El audio se genera en tu equipo, sin servidor ni cuentas |

## 📸 Capturas

<div align="center">

### Tono simple

<img src="docs/tono-simple.png" alt="Generador de un tono con osciloscopio" width="640">

### Múltiples tonos

<img src="docs/multiples-tonos.png" alt="Batido entre 200 y 210 Hz" width="640">

### Notas, barrido y descarga

<img src="docs/herramientas.png" alt="Paneles de notas, barrido y descarga WAV" width="640">

### En el teléfono

<img src="docs/movil.png" alt="Vista móvil" width="300">

</div>

## 🚀 Guía de uso

1. Abre **[kadmiel.cl/tone-generator](https://kadmiel.cl/tone-generator/)**.
2. Baja el volumen de tu equipo y pulsa **Reproducir** (o `Espacio`).
3. Ajusta la frecuencia con el deslizador, escribiéndola o con el teclado.
4. Elige la forma de onda y regula el volumen de a poco.

### Instalar como app

| Equipo | Pasos |
| --- | --- |
| Android (Chrome) | Menú **⋮** → **Instalar app** o **Agregar a la pantalla principal** |
| Windows / macOS (Chrome o Edge) | Ícono de instalar en la barra de direcciones |
| iPhone / iPad (Safari) | **Compartir** → **Agregar a inicio** |

### ⌨️ Atajos de teclado

**Tono simple**

| Tecla | Acción |
| --- | --- |
| `Espacio` | Reproducir / detener |
| `←` `→` | Un paso del deslizador (cerca de 1 %) |
| `Shift` + `←` `→` | ∓1 Hz |
| `Ctrl` / `Cmd` + `←` `→` | ∓0,01 Hz |
| `Ctrl` / `Cmd` + `Shift` + `←` `→` | ∓0,001 Hz |
| `Enter` | Confirmar la frecuencia escrita |

**Múltiples tonos** (con el cursor en el campo de frecuencia)

| Tecla | Acción |
| --- | --- |
| `↑` `↓` | ±1 Hz |
| `Shift` + `↑` `↓` | ±10 Hz |
| `Ctrl` / `Cmd` + `↑` `↓` | ±0,1 Hz |

### 🔗 Enlaces compartibles

```text
/tone-generator/#440            440 Hz, sinusoidal
/tone-generator/#1000,square    1000 Hz, cuadrada
/tone-generator/multiple/#m=40&t=440_sine_30_0~443_sine_30_0
```

- Ondas válidas: `sine`, `square`, `sawtooth`, `triangle`.
- En múltiples tonos, `m` es el volumen general y cada tono es `frecuencia_onda_volumen_balance`, separados por `~`.
- El balance va de `-100` (izquierda) a `100` (derecha).
- Los tonos compartidos cargan apagados, porque el navegador exige un clic para iniciar el audio.

### 🧪 Ideas de uso

- Afinar instrumentos.
- Probar parlantes, audífonos y subwoofers con el barrido.
- Buscar resonancias y vibraciones en muebles o equipos.
- Escuchar batidos entre dos frecuencias cercanas.
- Material para clases de física y acústica.

## 🛠 Desarrollo

Requiere **Node.js 22.23.4** o superior.

```bash
git clone https://github.com/gbrss/Tone-Generator.git
cd Tone-Generator
npm install
npm run dev        # http://localhost:4321/tone-generator/
```

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Sitio estático en `dist/` |
| `npm run preview` | Sirve el build (necesario para probar el modo sin conexión) |

## 🧩 Arquitectura

Sitio 100 % estático, sin librerías de interfaz: **Astro + TypeScript + Web Audio API**.

```mermaid
flowchart LR
  subgraph Simple["Tono simple"]
    O[Oscilador] --> G[Volumen] --> S[Salida]
    O --> A[Analizador]
  end
  subgraph Multi["Múltiples tonos"]
    T["Oscilador + volumen + balance (x16)"] --> M[Mezcla] --> V[Volumen general] --> C[Compresor] --> S2[Salida]
    M --> A2[Analizador]
  end
```

El analizador toma la señal antes del volumen, así el gráfico se ve completo aunque escuches bajo.

```text
src/
├── components/   ToneGenerator · MultiToneGenerator · Visualizer
├── layouts/      Layout.astro (metadatos, Open Graph, registro del service worker)
├── lib/          audio.ts · notes.ts · wav.ts · visualizer.ts
├── integrations/ service-worker.mjs (genera sw.js al compilar)
├── styles/       controls.css
└── pages/        index.astro · multiple.astro
public/           iconos, manifest, imagen para compartir y _redirects
worker/           proxy para kadmiel.cl/tone-generator
docs/             capturas de este README
```

<details>
<summary><b>Detalles técnicos</b></summary>

- **Sin chasquidos:** los cambios usan `setTargetAtTime`, y los archivos WAV llevan un fundido de 15 ms.
- **Escala logarítmica:** `f = 22000^(p / 1000)`, con `p` entre 0 y 1000.
- **Volumen:** ganancia `(v / 100)²`, más natural al oído. Se recuerda en `localStorage`.
- **WAV:** se renderiza con `OfflineAudioContext`.
- **Gráfico:** FFT de 8192 sobre `<canvas>`, que se detiene sin sonido o con la pestaña oculta.
- **Sin conexión:** las páginas se piden primero a la red y, si falla, salen de la caché.

</details>

### Personalización

| Qué | Dónde |
| --- | --- |
| Rango de frecuencias y ondas | `src/lib/audio.ts` |
| Colores y tema | `src/layouts/Layout.astro` |
| Textos | `src/pages/` |
| Ícono e imagen para compartir | `public/` |

## ☁️ Despliegue

Cada `push` a `main` se publica con **Cloudflare Pages** (comando `npm run build`, carpeta `dist`).

El sitio se compila con `base: '/tone-generator'`. El Worker `kadmiel-tone-generator` ([código](worker/kadmiel-proxy.js)) lo muestra en `kadmiel.cl/tone-generator`. Si cambia el Worker, hay que desplegarlo aparte.

- La versión de Node sale de `.node-version`. No definas `NODE_VERSION` en Cloudflare, porque la reemplaza.
- Para publicarlo en otro dominio, cambia `site` y `base` en `astro.config.mjs`, y `public/_redirects`.

## 🌐 Compatibilidad

Pensado para las versiones actuales de Chrome, Edge, Firefox y Safari. Probado en Chromium, con la instalación y el modo sin conexión verificados en un teléfono. Safari e iOS están pendientes de prueba.

Muchos parlantes de teléfonos y notebooks no reproducen bien los extremos graves o agudos: que no se oiga no significa que el tono no se esté generando.

## ⚠️ Cuida tu audición

> **Puedes dañar tu audición o tus parlantes si reproduces tonos a volúmenes altos.**

Empieza siempre bajo, sobre todo con audífonos y en frecuencias agudas. No subas el volumen para compensar tonos que casi no se oyen. Esta herramienta **no es un dispositivo médico** ni promete efectos terapéuticos.

## 🤝 Contribuir

Las ideas y correcciones son bienvenidas: abre un [issue](https://github.com/gbrss/Tone-Generator/issues) o envía un pull request.

## 📄 Créditos y licencia

Inspirado en el [Online Tone Generator](https://www.szynalski.com/tone-generator/) de Tomasz P. Szynalski. Es una implementación independiente, sin código ni recursos del original.

Licencia [MIT](LICENSE) © 2026 Juan Osses Izquierdo · Hecho en Chile por [Kadmiel](https://kadmiel.cl)
