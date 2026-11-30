// Jenkins reference pipeline for this repo.
//
// This repo is hosted on GitHub and GitHub Actions
// (.github/workflows/daily-tests.yml) is the pipeline that actually runs.
// This Jenkinsfile mirrors the same stages (Django API tests -> Cypress BDD
// e2e -> Mochawesome reporting) so the pipeline design can be demonstrated
// on, or ported to, a Jenkins-hosted project.
//
// Requires on the agent/tooling side:
//   - Python 3.10+ on PATH (python3 / pip3)
//   - NodeJS plugin configured with a tool named "Node20"

pipeline {
    agent any

    tools {
        nodejs 'Node20'
    }

    options {
        timestamps()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Python Dependencies') {
            steps {
                sh 'python3 -m pip install --upgrade pip'
                sh 'pip3 install -r requirements.txt'
            }
        }

        stage('Django Unit & API Tests') {
            steps {
                sh 'python3 manage.py test'
            }
        }

        stage('Install Node Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Start Django Server') {
            steps {
                sh 'python3 manage.py migrate'
                sh 'python3 manage.py loaddata books_fixture.json'
                sh 'nohup python3 manage.py runserver 8000 > django-server.log 2>&1 &'
                sh 'npx wait-on http://127.0.0.1:8000'
            }
        }

        stage('Cypress BDD E2E Tests') {
            steps {
                sh 'npm run cy:run'
            }
        }
    }

    post {
        always {
            // Generate the HTML report even if the Cypress stage failed.
            sh 'npm run report || true'
            archiveArtifacts artifacts: 'cypress/reports/**, cypress/screenshots/**, cypress/videos/**, django-server.log', allowEmptyArchive: true
            sh 'pkill -f "manage.py runserver" || true'
        }
    }
}
