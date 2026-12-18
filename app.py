# app.py - Flask backend server
from flask import Flask, render_template, request, jsonify
import data
import os

app = Flask(__name__)
@app.context_processor
def inject_user():
    return dict(user=data.user_info)

@app.errorhandler(404)
def not_found(e):
    # We pass 'user' here so the 404 page knows your name/logo
    return render_template('404.html', user=data.user_info), 404

@app.route('/')
def home():
    return render_template('index.html',
                           user=data.user_info,
                           projects=data.projects,
                           skills=data.skills,
                           services=data.services)

@app.route('/contact', methods=['POST'])
def contact():
    form = request.json
    print(f"Message from {form.get('name')} ({form.get('email')}): {form.get('message')}")
    return jsonify({"success": True, "message": "Message received!"})

@app.route('/resume')
def resume():
    path = app.root_path + data.user_info['resume_path']
    if os.path.exists(path):
        return app.send_static_file('files/gevii_resume.pdf')
    return jsonify({"available": False})

@app.errorhandler(404)
def not_found(e):
    return render_template('404.html'), 404

if __name__ == '__main__':
    app.run(debug=True)