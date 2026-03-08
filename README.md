Assignment for task creator, to create the task, view the details and the list of all the created tasks.

Frontend that was used was React (Axios & Router)

Backend that was used was Django (REST Framework)

CSS file but not any specific framework, as per guideline.

Database was used SQLite. ( Light for developing )

Docker containers and compose to run both services anywhere.

The environment that was used locally is Visual Studio Code.

The folder is:
    -back
    -front
    -docker-compose yml
    -README.md

For both frontend and backend terminals command prompt was used, but if Powershell needs to be used, the "Set-ExecutionPolicy RemoteSigned" must run.

*BACKEND:
    cd back  ->  pip install -r requirements.txt ( the dependencies were frozen so that we can run them again)  ->  python manage.py makemigrations -> python manage.py migrate  -->  python manage.py runserver ---->  http://localhost:8000

*FRONTEND:
    Firstly make sure you have node.js installed at your computer ---> cd front  --> npm install -->  npm start --->  http://localhost:3000


*DOCKER:
    Firstly make sure that docker is installed and running and that the WSL version is up to date, otherwise run wsl --update on your cmd --> docker-compose up --build ( from the root folder, to start both of the servers)

Every file that was created and edited, has comments inside so that there will be a basic showcase of the reasons behind of every decision.

Finally, make sure that the PATH includes both node, docker and of course python.

Thank you for your time.