pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.63.0-noble'
            args '--ipc=host'
        }
    }
    environment{
        USER_EMAIL = credentials('email-1')
        EVENTHUB_GMAIL_USER_TEST_EMAIL = credentials('email-2')
       USER_PASSWORD = credentials('psw-email-1')
        EVENTHUB_GMAIL_USER_TEST_PSW = credentials('psw-email-2')
        LOGINPAGE_BASE_URL = credentials('url')
    }
    stages {
        stage('Check environment') {
            steps {
                sh 'node --version'
                sh 'ls /ms-playwright'
            }
        }
        stage('Install dependencies'){
            steps{
                sh 'npm ci'
            }
        }
        stage('Run Tests'){
            steps{
                sh 'npm run pageObjModel_ts'
            }
        }
    }
    
}