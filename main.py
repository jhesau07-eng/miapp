import webview
import os

# Ruta absoluta del archivo HTML principal
ruta_html = os.path.abspath("index.html")

# Crear una ventana con tu sitio
webview.create_window("Mi App", ruta_html)
webview.start()
