
pipeline {
    agent any

    environment {
        // Paths for Node.js and Git
        PATH = "C:\\Program Files\\nodejs;C:\\Program Files\\Git\\cmd;${env.PATH}"

        // Securely retrieve credentials
        SAUCEDEMO_USERNAME = credentials('SAUCEDEMO_USERNAME')
        SAUCEDEMO_PASSWORD = credentials('SAUCEDEMO_PASSWORD')

        CI = 'true'
    }

    parameters {
        choice(
            name: 'SUITE',
            choices: ['all', 'smoke', 'regression'],
            description: 'Choose test suite'
        )

        choice(
            name: 'BROWSER',
            choices: ['all', 'chromium', 'firefox', 'webkit'],
            description: 'Choose browser'
        )
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Tests') {
            steps {
                script {
                    def args = ""

                    // Suite Logic
                    if (params.SUITE == 'smoke') {
                        args += "--grep @smoke"
                    } else if (params.SUITE == 'regression') {
                        args += "--grep @regression"
                    }

                    // Browser Logic
                    if (params.BROWSER != 'all') {
                        args += " --project=${params.BROWSER}"
                    }

                    // Run Playwright tests
                    // Auth setup project runs through project dependencies
                    bat "npx playwright test ${args}"
                }
            }
        }
    }

    post {
        always {
            script {
                // --------------------------------
                // 1. Generate Allure HTML Report
                // --------------------------------

                def allureStatus = bat(
                    returnStatus: true,
                    script: '''
                        if not exist allure-results (
                            echo No Allure results directory found.
                            exit /b 0
                        )

                        powershell -NoProfile -Command "$files = Get-ChildItem 'allure-results' -Filter '*-result.json' -File -ErrorAction SilentlyContinue; if ($files) { exit 0 } else { exit 1 }"

                        if errorlevel 1 (
                            echo No Allure result files found. Skipping report generation.
                            exit /b 0
                        )

                        call npx allure generate allure-results --clean -o allure-report
                    '''
                )

                if (allureStatus != 0) {
                    echo 'WARNING: Allure report generation failed.'
                }

                // --------------------------------
                // 2. Create Playwright Report ZIP
                // --------------------------------

                bat 'if exist playwright-report.zip del /F /Q playwright-report.zip'

                bat '''
                    if exist playwright-report (
                        powershell -Command "Compress-Archive -Path 'playwright-report' -DestinationPath 'playwright-report.zip'"
                    )
                '''

                // Archive Playwright ZIP
                archiveArtifacts(
                    artifacts: 'playwright-report.zip',
                    allowEmptyArchive: true
                )

                // --------------------------------
                // 3. Create Allure Report ZIP
                // --------------------------------

                bat 'if exist allure-report.zip del /F /Q allure-report.zip'

                bat '''
                    if exist allure-report (
                        powershell -Command "Compress-Archive -Path 'allure-report' -DestinationPath 'allure-report.zip'"
                    )
                '''

                // Archive Allure ZIP
                archiveArtifacts(
                    artifacts: 'allure-report.zip',
                    allowEmptyArchive: true
                )
            }

            // --------------------------------
            // 4. Publish Playwright HTML Report
            // --------------------------------

            publishHTML([
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report'
            ])

            // --------------------------------
            // 5. Publish Allure HTML Report
            // --------------------------------

            publishHTML([
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'allure-report',
                reportFiles: 'index.html',
                reportName: 'Allure HTML Report'
            ])
        }
    }
}
