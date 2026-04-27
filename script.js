let arr = [];
let gameMode = false;
let selected = [];

const infoBox = document.getElementById("info");
const instructions = document.getElementById("instructions");

/* SORT INFO + COMPLEXITY */
function updateInfo(){
  let algo = document.getElementById("algo").value;

  if(algo==="bubble"){
    infoBox.innerHTML = `
      <b>Bubble Sort</b><br>
      Compares adjacent elements and swaps them if needed to push larger elements right.<br>
      <b>Time:</b> O(n²) <br>
      <b>Space:</b> O(1)
    `;
  }

  if(algo==="selection"){
    infoBox.innerHTML = `
      <b>Selection Sort</b><br>
      Finds the smallest element and places it at the correct position step by step.<br>
      <b>Time:</b> O(n²) <br>
      <b>Space:</b> O(1)
    `;
  }

  if(algo==="quick"){
    infoBox.innerHTML = `
      <b>Quick Sort</b><br>
      Uses a pivot to divide the array into smaller parts and sorts recursively.<br>
      <b>Time:</b> O(n log n) avg, O(n²) worst <br>
      <b>Space:</b> O(log n)
    `;
  }

  if(algo==="merge"){
    infoBox.innerHTML = `
      <b>Merge Sort</b><br>
      Splits the array into halves and merges them back in sorted order.<br>
      <b>Time:</b> O(n log n) <br>
      <b>Space:</b> O(n)
    `;
  }
}

/* GENERATE ARRAY */
function generate(){
  let n = document.getElementById("size").value || 15;
  arr = [];

  for(let i=1;i<=n;i++) arr.push(i);
  arr.sort(()=>Math.random()-0.5);

  gameMode = false;
  selected = [];

  updateInfo();
  render();
}

/* RENDER GRAPH OR GAME */
function render(){
  let v = document.getElementById("visualizer");
  v.innerHTML = "";

  arr.forEach((val,i)=>{
    let el = document.createElement("div");

    if(gameMode){
      el.className = "ball";
      el.innerText = val;
      el.onclick = () => clickBall(i);
    } else {
      el.className = "bar";
      el.style.height = val * 5 + "px";

      let label = document.createElement("span");
      label.innerText = val;
      el.appendChild(label);
    }

    v.appendChild(el);
  });
}

/* PLAY ANIMATION */
async function play(){
  gameMode = false;
  let speed = 300 - document.getElementById("speed").value * 2;

  for(let i=0;i<arr.length;i++){
    for(let j=0;j<arr.length-i-1;j++){
      if(arr[j] > arr[j+1]){
        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
        render();
        await sleep(speed);
      }
    }
  }
}

/* START GAME MODE */
function startGame(){
  gameMode = true;
  selected = [];

  let algo = document.getElementById("algo").value;

  if(algo==="bubble"){
    instructions.innerText = "Game Rule: Only swap adjacent numbers if left > right.";
  }
  else if(algo==="selection"){
    instructions.innerText = "Game Rule: Find smallest number and move it to the front.";
  }
  else if(algo==="quick"){
    instructions.innerText = "Game Rule: Move smaller numbers left and bigger numbers right.";
  }
  else if(algo==="merge"){
    instructions.innerText = "Game Rule: Combine smaller sorted parts step by step.";
  }

  render();
}

/* GAME CLICK LOGIC */
function clickBall(i){
  selected.push(i);

  if(selected.length === 2){
    let a = selected[0];
    let b = selected[1];

    /* BASIC RULE: only swap if needed */
    if(arr[a] > arr[b]){
      [arr[a], arr[b]] = [arr[b], arr[a]];
    }

    selected = [];
    render();

    if(checkSorted()){
      instructions.innerText = "🎉 Sorted Successfully!";
      gameMode = false;
    }
  }
}

/* CHECK SORTED */
function checkSorted(){
  for(let i=1;i<arr.length;i++){
    if(arr[i] < arr[i-1]) return false;
  }
  return true;
}

/* SLEEP FOR ANIMATION */
function sleep(ms){
  return new Promise(resolve => setTimeout(resolve, ms));
}
