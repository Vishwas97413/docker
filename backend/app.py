from flask import Flask, request

app = Flask(__name__)

@app.route('/submit', methods=['POST'])
def submit():
    name = request.form.get('name')
    age = request.form.get('age')
    return f"Received: {name}, {age}"

app.run(host='0.0.0.0', port=5000)
