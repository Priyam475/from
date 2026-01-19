from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/process', methods=['GET', 'POST'])
def process():
    if request.method == 'POST':
        data = request.get_json()
    else:
        data = request.args.get('data')
    # Logic to process data
    return jsonify({"status": "success", "received": data, "message": "Processed by Flask"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)