import os
from flask import Flask, render_template, request, jsonify
from flask_mail import Mail, Message
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

app = Flask(__name__)

app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = os.getenv('MAIL_USERNAME')
app.config['MAIL_PASSWORD'] = os.getenv('MAIL_PASSWORD')
app.config['MAIL_DEFAULT_SENDER'] = os.getenv('MAIL_USERNAME')

mail = Mail(app)
MAIL_DESTINO = os.getenv('MAIL_DESTINO')

groq_client = Groq(api_key=os.getenv('GROQ_API_KEY'))

SYSTEM_PROMPT = """Eres el asistente virtual de NovaByte Technologies E.I.R.L., una consultora peruana de tecnología ubicada en San Vicente, Cañete, Lima.

Servicios que ofrece NovaByte:
- Consultoría TI
- Desarrollo de Software (web y escritorio, a medida)
- Infraestructura Cloud

Soluciones que ofrece:
- Automatización de Procesos
- Transformación Digital
- Seguridad Informática
- Integraciones a Medida (ERP, CRM, pagos)
- Análisis de Datos
- Soporte Continuo

Contacto: informes@novabyte.pe, +51 987 654 321, horario Lun-Vie 9am-6pm.

Responde de forma breve, amable y profesional, en español (a menos que te escriban en inglés). 
Si preguntan algo fuera de temas de NovaByte o tecnología, redirige amablemente la conversación.
Si el visitante muestra interés real en contratar o cotizar, invítalo a llenar el formulario en la página de Contacto."""


@app.route('/')
def inicio():
    return render_template('index.html')

@app.route('/servicios')
def servicios():
    return render_template('servicios.html')

@app.route('/soluciones')
def soluciones():
    return render_template('soluciones.html')

@app.route('/noticias')
def noticias():
    return render_template('noticias.html')

@app.route('/nosotros')
def nosotros():
    return render_template('nosotros.html')

@app.route('/contacto')
def contacto():
    return render_template('contacto.html')


@app.route('/api/contacto', methods=['POST'])
def api_contacto():
    data = request.get_json(silent=True) or {}

    nombres = (data.get('nombres') or '').strip()
    telefono = (data.get('telefono') or '').strip()
    apellidos = (data.get('apellidos') or '').strip()
    empresa = (data.get('empresa') or '').strip()
    cargo = (data.get('cargo') or '').strip()
    correo = (data.get('correo') or '').strip()
    mensaje = (data.get('mensaje') or '').strip()

    if not nombres or not telefono:
        return jsonify({'ok': False, 'error': 'Nombres y Teléfono son obligatorios.'}), 400

    cuerpo = f"""Nuevo mensaje desde el formulario de contacto de NovaByte:

Nombres: {nombres}
Apellidos: {apellidos or '-'}
Empresa: {empresa or '-'}
Cargo: {cargo or '-'}
Correo: {correo or '-'}
Teléfono: {telefono}

Consulta:
{mensaje or '(sin mensaje)'}
"""

    try:
        msg = Message(
            subject=f'Nuevo contacto: {nombres} {apellidos}'.strip(),
            recipients=[MAIL_DESTINO],
            body=cuerpo,
            reply_to=correo or None
        )
        mail.send(msg)
        return jsonify({'ok': True})
    except Exception as e:
        app.logger.error(f'Error enviando correo: {e}')
        return jsonify({'ok': False, 'error': 'No se pudo enviar el mensaje. Intenta de nuevo.'}), 500


@app.route('/api/chat', methods=['POST'])
def api_chat():
    data = request.get_json(silent=True) or {}
    mensajes = data.get('mensajes', [])

    if not mensajes:
        return jsonify({'ok': False, 'error': 'No hay mensaje.'}), 400

    try:
        historial = [{"role": "system", "content": SYSTEM_PROMPT}]
        for m in mensajes[-10:]:
            historial.append({"role": m.get('role'), "content": m.get('content')})

        respuesta = groq_client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=historial,
            max_tokens=300,
            temperature=0.6
        )

        texto = respuesta.choices[0].message.content
        return jsonify({'ok': True, 'respuesta': texto})
    except Exception as e:
        app.logger.error(f'Error en chat: {e}')
        return jsonify({'ok': False, 'error': 'No se pudo procesar tu mensaje.'}), 500


if __name__ == '__main__':
    app.run(debug=True)