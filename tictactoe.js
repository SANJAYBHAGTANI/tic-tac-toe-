function startgame() {
    const player1 = document.querySelector('#user1').value;
    const player2 = document.querySelector('#user2').value;
    storageplayer1=player1;
    storageplayer2=player2;
    if (player1=="" || player2=="") {
        alert("Please enter player names");
    }
    else {
        document.querySelector('.game').style.display = "none";
        document.querySelector('.gamearea').style.display = "block";
    }
    setName();
}
function setName() {
    document.querySelector('#player1').innerText = storageplayer1 + "(X) :";
    document.querySelector('#player2').innerText = storageplayer2 + "(O) :";
}

var flag = true;
var states=[1,0,1,0,1,0,0,1,0];
var player1 = 0,player2 = 0;
resultdiv = document.getElementById('status');
document.querySelector('.box').addEventListener('click', function(e) {
    if (e.target.id)
        console.log(e.target.id);
    setval(e.target);
    });

function setval(box) {
    id = box.id;
    if(flag){
        if(states[id] == 1 || states[id] == 0){
            box.innerHTML = "X";
            states[id] = "X";
            flag = !flag;
            checkwin(!flag);
        }
    }
    else{
            if(states[id] == 1 || states[id] == 0)
                {
                box.innerHTML = "O";
                states[id] = "O";
                flag = !flag;
                checkwin(!flag);
            }
        }
    }

windiv = document.getElementById('status');
function checkwin(type)
{
    for(let x=0;x<winIndexes.length;x++)
    {
        let [a,b,c]=winIndexes[x];
        if(setwinner){
        if(states[a]==states[b] && states[b]==states[c])
        {
            windiv.innerHTML=type?storageplayer1+"  Winner!!!!! ":storageplayer2+"  Winner!!!!!  ";
            windiv.style="display:block";
            setwinner(winIndexes[x]);
            setDisable();
            setCount(type);
            return;
        }
    }
    
    }  
    let allFilled = true;
    for (let i = 0; i < states.length; i++) {
        if (states[i] !== 'X' && states[i] !== 'O') { 
            allFilled = false;
        }
    }

    if (allFilled) {
        windiv.innerHTML = "It's Draw !!";
        windiv.style = "display:block";
        for (var i = 0; i < states.length; i++) {
            document.getElementById(i).style.backgroundColor = "purple";
            document.getElementById(i).style.color = "darkblue";
        }
        setDisable();
    }
    
}


function setCount(type){
    console.log(type);
    (type)?player1++:player2++;
    document.getElementById('player1').innerText= storageplayer1 + "(X) : " +player1;
    document.getElementById('player2').innerText= storageplayer2 + "(O) : " +player2;
}

var winIndexes=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
function setwinner(index){
    for (let i = 0; i < index.length; i++) {
        document.getElementById(index[i]).style.backgroundColor="lightgreen";
        document.getElementById(index[i]).style.color="black";
    }
}

function setDisable(){
    for (let i = 0; i < states.length; i++) {
        if(states[i]==0 || states[i]==1){
            states[i]=null;
}
}
}

function backtomenu() {
    alert("you want to go back to menu, the current game will be reset");
    location.reload();
}
function reset() {
    flag = true;
    states=[1,0,1,0,1,0,0,1,0];
    windiv.style="display:none";
    for (let i = 0; i < states.length; i++) {
        document.getElementById(i).innerHTML="";
        document.getElementById(i).style.backgroundColor="black";
        document.getElementById(i).style.color="white";
        document.getElementById(i).style.hover="lightyellow";
    }
}

