from src import create_app


app = create_app()


@app.route('/',methods=['GET'])
def home():
    return "<h1>Welcome to the Student Management System<h1>"