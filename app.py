# app.py - Flask backend with real email sending
from flask import Flask, render_template, request, jsonify
import data
import os
import resend

app = Flask(__name__)

# Set your Resend API key (from environment variable or hardcoded for now)
resend.api_key = os.environ.get('RESEND_API_KEY', 're_YOUR_API_KEY_HERE')

@app.route('/')
def home():
    return render_template('index.html',
                           user=data.user_info,
                           projects=data.projects,
                           skills=data.skills,
                           services=data.services)

@app.route('/contact', methods=['POST'])
def contact():
    form_data = request.json
    name = form_data.get('name')
    email = form_data.get('email')
    message = form_data.get('message')

    try:
        # Send email via Resend
        params = {
            "from": "Portfolio Contact <onboarding@resend.dev>",  # Free tier uses this
            "to": [data.user_info['email']],  # Your email (gevolorpeter@gmail.com)
            "subject": f"New Portfolio Message from {name}",
            "html": f"""
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #c084fc;">New Message from Portfolio</h2>
                    <p><strong>From:</strong> {name} ({email})</p>
                    <p><strong>Message:</strong></p>
                    <div style="background: #f5f5f5; padding: 1rem; border-radius: 8px; margin-top: 1rem;">
                        {message}
                    </div>
                    <p style="color: #666; font-size: 0.85rem; margin-top: 2rem;">
                        Sent via gevii-portfolio
                    </p>
                </div>
            """
        }
        resend.Emails.send(params)
        print(f"✅ Email sent from {name} ({email})")
        return jsonify({"success": True, "message": "Message sent!"})
    except Exception as e:
        print(f"❌ Email error: {e}")
        return jsonify({"success": False, "message": "Failed to send"}), 500

@app.route('/resume')
def resume():
    import os
    resume_path = app.root_path + data.user_info['resume_path']
    if os.path.exists(resume_path):
        return app.send_static_file('files/gevii_resume.pdf')
    return jsonify({"available": False})

@app.errorhandler(404)
def not_found(e):
    return render_template('404.html', user=data.user_info), 404

@app.context_processor
def inject_user():
    return dict(user=data.user_info)

if __name__ == '__main__':
    app.run(debug=True)