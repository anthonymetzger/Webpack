
import React from 'react';
import ReactDOM from 'react-dom';



const rootElement = document.getElementById('root');
const sampleComponent = <div> React and webpack are working! </div>;

setTimeout(() => {
  ReactDOM.render(sampleComponent, rootElement);
}, 0);


setTimeout(() => {
  console.log("Nightmare check:", document.querySelector('#root div'));
}, 1000);
