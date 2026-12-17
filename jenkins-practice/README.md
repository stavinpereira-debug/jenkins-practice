# Jenkins practice project

A tiny Node project with 3 tests, so you can learn how a Jenkins pipeline runs.

## What you need
- Jenkins running at http://localhost:8080
- Node.js installed for all users (check with `node -v` in a new terminal)
- Restart the Jenkins service after installing Node, so Jenkins can find it

## Test it on your laptop first (1 minute)
Open a terminal in this folder:
    npm test
    npm run build
You should see 3 passing tests and "Build finished".

## Run it in Jenkins
1. Copy this whole folder to C:\projects\jenkins-practice
   (Jenkins often cannot read OneDrive or Desktop folders)
2. In Jenkins: New Item > name it `practice` > Pipeline > OK
3. Scroll to Pipeline. Definition: "Pipeline script". Paste the content of the file `Jenkinsfile`.
   Because the files are in C:\projects\jenkins-practice, change the first stage to:

       stage('Check tools') { steps { dir('C:\\projects\\jenkins-practice') { bat 'node -v' } } }

   and put the same dir('C:\\projects\\jenkins-practice') { ... } around the other bat lines.
   (Or put the project in Git and choose "Pipeline script from SCM".)
4. Save, then Build Now.
5. Click the build number > Console Output. A green tick = success.

## Make it fail on purpose (this teaches you the most)
Open test/price.test.js, change 2359 to 9999, run the build again.
The Test stage turns red and Build is skipped. Change it back to fix it.
GitHub Learning Practice
This project is used to learn Git, GitHub, and Jenkins.
Branch Learning
This change was made inside the feature-github-learning branch.

## Files
- Jenkinsfile                 practice pipeline: check tools, test, build, save result
- Jenkinsfile.eventzity-app   pipeline for the Eventzity app (install, type check, bundle)
- src, test, scripts          the tiny project
