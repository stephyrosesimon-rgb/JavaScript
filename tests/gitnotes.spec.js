/* Git:-Its a version control tool, Its a tool working locally on our computer,used to track the changes in the code
Github:-Its an online hosting platform.Used to share code with teammates
We don't need internet for git, but we need internet for github
----steps to push into code very first time-----------
to configure username:->git config --global user.name "stephyrosesimon"
to configure password:->git config --global user.email "stephyrosesimon@gmail.com"
to check them:-git config --global user.name
              git config --global user.email
To initialize git:- git init
To check the current status :-git status(which means anything remain to push into the git)
To check branch-----git branch
To change branch to main--- git branch -M main
to add file --- git add .(For adding everything otherwise mention the name of the file)
To stage--- git commit -m "commit_message"
To connect repo url with project:- git remote add origin repourl
check branch--git branch
to push----git push -u origin main
if error message to pull --git pull --rebase origin main
then push
to pull----git branch
git checkout branchname
git pull origin branchname
---Jenkins---------------------
CICD tool----continuous integration and continuous deployment
first we push code to git and integrate the project url to jenkins
Then shechudle a time in jenkin,then jenkins will check errors in code and if the run is suceesful then it says passed,otherwise its failed.
error can be checked in console output
--------------copilot----------------
Its an AI tool inbuilt tool in vs code


*/