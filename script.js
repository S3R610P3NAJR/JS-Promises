
function dustTheTruck (){
 return new Promise((resolve,reject)=>{
   setTimeout(()=>{
      resolve("The truck was fairy dusty.");
   },5000);
 });
};


function checkTirePressure(){
 return new Promise((resolve,reject)=>{
   setTimeout(()=>{
      resolve("The tires only needed 2-3 more psi.");
   },5000);
 });
};

async function december10(){
   const uno = await dustTheTruck();
   console.log(uno);
   const dos = await checkTirePressure();
   console.log(dos);
   setTimeout(()=>{
      console.log('It was a good productive day!');
   },5000);
};


december10();


 async function getUserInfo (){
   const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
   const jsonResponse = await response.json();
   console.log(jsonResponse);
 };

 getUserInfo();

































/*
async function getUser(){
   const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
   const jsonResponse = await response.json();
   console.log(jsonResponse);
};


getUser();


*/



























/*
function eatBreakfast(){
   return new Promise((resolve,reject)=>{
      setTimeout(()=>{
         resolve('The eggs were perfectly cooked.');
      },5000);
   });
};

function cleanFan(){
   return new Promise((resolve,reject)=>{
      setTimeout(()=>{
         resolve('The fan was super dirty, but clean now.');
      },5000);
   });
};

function cleanBackyard(){
   return new Promise((resolve,reject)=>{
      setTimeout(()=>{
         resolve('Cleaned the leaves from the floor.');
      },5000);
   });
};

async function toDoToday(){
   const uno = await eatBreakfast();
   console.log(uno);
   const dos = await cleanFan();
   console.log(dos);
   const tres = await cleanBackyard();
   console.log(tres);
   setTimeout(()=> {
      console.log(`I'm Exhasuted!`);
   },5000);
};


toDoToday();

*/
