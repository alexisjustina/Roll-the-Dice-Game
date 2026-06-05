const playGame = document.querySelector(".playGame");
const body = document.querySelector(".body");
const body2 = document.querySelector("body");


let arr = ['<img class="imgs size" src="Ellipse 10.png" alt="">',
'<img class="imgs size" src="Ellipse 14-2.png" alt="">',
'<img class="imgs size" src="Ellipse 14-1.png" alt="">',
'<img class="imgs size" src="Ellipse 14-3.png" alt="">',
'<img class="imgs size" src="Ellipse 14-4.png" alt="">',
'<img class="imgs size" src="Ellipse 14-5.png" alt="">'
]

const gameCredPlayer = 
       {img: "",
               
       playName: ""}  
const gameCredComp = {
              img: "",
               playName: ""
       }

       const alpha = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']
       let compName = '#'
       let ran = Math.floor(Math.random() * 26)
       let ran2 = Math.floor(Math.random() * 26)
       let ran3 = Math.floor(Math.random() * 26)
       let ran4 = Math.floor(Math.random() * 26)
       let ran5 = Math.floor(Math.random() * 26)
      let namee = compName + alpha[ran] + alpha[ran2] + alpha[ran3] + alpha[ran4] + alpha[ran5]
      gameCredComp.playName = namee
       console.log(gameCredComp.playName)

playGame.addEventListener("click", () => {
       body.innerHTML = `
       <span class="arrow">&leftarrow;</span>
       <h1>Select your avartar</h1>
       <div class="avartars">
            <div class="img"><img class="imgs size" src="Ellipse 10.png" alt="" width="300" height="300"></div>
            <div class="img"><img class="imgs size" src="Ellipse 14-2.png" alt="" width="300" height="300"></div>
           <div class="img"><img class="imgs size" src="Ellipse 14-1.png" alt="" width="300" height="300"></div>
            <div class="img"><img class="imgs size" src="Ellipse 14-3.png" alt="" width="300" height="300"></div>
             <div class="img"><img class="imgs size" src="Ellipse 14-4.png" alt="" width="300" height="300"></div>
            <div class="img"><img class="imgs size" src="Ellipse 14-5.png" alt="" width="300" height="300"></div>
             <div class="add">&plus;<span>Add</span></div>
       </div>
       `;

       const add = document.querySelector(".add")
       
       const arrow = document.querySelector(".arrow");
       const images = document.querySelectorAll(".img")

       add.addEventListener("click", ()=>{
              add.innerHTML = `<img class="imgs" src="Ellipse 14.png" alt="" width="300" height="300">`
              body.innerHTML = `<span class="arrow">&leftarrow;</span>
              <div class="avat">${add.innerHTML}</div>
              <input type="text" placeholder="Type your name...">
              <button class="next">Next</button>`

              const input = document.querySelector("input")
              const next = document.querySelector(".next")

              let ran = Math.floor(Math.random() * arr.length)
              gameCredComp.img = arr[ran]
             console.log(gameCredComp)
             gameCredPlayer.playName = input.value

              next.addEventListener("click", ()=>{
                     body2.innerHTML = `<div class="boards">
                     <div class="score--boards">
                            <div><span class="score--1">0</span></div>
                            <span class="sym">:</span>
                            <div><span class="score--2">0</span></div>
                     </div>
                     <div class="dice--board"><img class="dice" src="./diceImg/dice1.png"></div>
                     <button class="roll">Roll Dice</button>
              </div>
              <div class="cont">
                     <div class="first-cont">
                            <span class="player1">${input.value}</span>
                     <div class="cont--div">${add.innerHTML}</div>
                     <span class="cont__span-time">Your turn!!</span>
                     </div>
                     <div class="line"></div>
                     <div class="second-cont">
                            <span class="player2">${gameCredComp.playName}</span>
                     <div class="cont--div">${gameCredComp.img}</div>
                     <span class="cont__span-time2">Wait...</span>
                     </div>
              </div>`

              const roll = document.querySelector(".roll")
              const diceBoard = document.querySelector(".dice")
              const score1 = document.querySelector(".score--1")
              const score2 = document.querySelector(".score--2")
              const firstCont = document.querySelector(".first-cont")
              const secondCont = document.querySelector(".second-cont")
              const timeText = document.querySelector(".cont__span-time")
              const timeText2 = document.querySelector(".cont__span-time2")

              let scores = 0
              let scores2 = 0


                     timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."

              roll.addEventListener("click", (e)=>{

                     e.preventDefault()
                     firstCont.style.opacity = "100%"
                     secondCont.style.opacity = "50%"
                     timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."

                     setTimeout(() => {
                            firstCont.style.opacity = "50%"
                            secondCont.style.opacity = "100%"
                     timeText2.innerHTML = "Your turn!!"
                     timeText.innerHTML = "Wait..."
                     }, 1000);
                     setTimeout(() => {
                            firstCont.style.opacity = "100%"
                            secondCont.style.opacity = "50%"
                     timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."
                     }, 2000);

                     const rann = Math.floor(Math.random() * 6) + 1
                     scores += rann
                     score1.innerHTML = scores
                     diceBoard.src = `./diceImg/dice${rann}.png`
                     if(score1.innerHTML >= 100){
                            body2.innerHTML = ` <div class="winning--cont">
                            <span class="player1">${input.value}</span>
                     <div class="winning--img">${gameCredPlayer.img}</div>
                     <span class="winning--text">You win!</span>
                     </div>`
                     }

                     setTimeout(() => {
                            const rann2 = Math.floor(Math.random() * 6) + 1
                     scores2 += rann2
                     score2.innerHTML = scores2
                     diceBoard.src = `./diceImg/dice${rann2}.png`
                     if(score2.innerHTML >= 100){
                            body2.innerHTML = ` <div class="winning--cont">
                            <span class="player1">${gameCredComp.playName}</span>
                     <div class="winning--img">${gameCredComp.img}</div>
                     <span class="winning--text">You win!</span>
                     </div>`
                     }
                     }, 1000);
                     
                    
              })
              })
       })

       arrow.addEventListener("click", ()=>{

              body.innerHTML = ` <h1>Roll the dice!</h1>
              <a><button class="playGame">Play</button></a>`

              const playGame = document.querySelector(".playGame");
              playGame.addEventListener("click", () => {
                     body.innerHTML = `
                     <span class="arrow">&leftarrow;</span>
                     <h1>Select your avartar</h1>
                     <div class="avartars">
                          <div class="img"><img class="imgs size" src="Ellipse 10.png" alt="" width="300" height="300"></div>
                          <div class="img"><img class="imgs size" src="Ellipse 14-2.png" alt="" width="300" height="300"></div>
                         <div class="img"><img class="imgs size" src="Ellipse 14-1.png" alt="" width="300" height="300"></div>
                          <div class="img"><img class="imgs size" src="Ellipse 14-3.png" alt="" width="300" height="300"></div>
                           <div class="img"><img class="imgs size" src="Ellipse 14-4.png" alt="" width="300" height="300"></div>
                          <div class="img"><img class="imgs size" src="Ellipse 14-5.png" alt="" width="300" height="300"></div>
                           <div class="add">&plus;<span>Add</span></div>
                     </div>
                     `;

                     const add = document.querySelector(".add")
                     add.addEventListener("click", ()=>{
                            add.innerHTML = `<img class="imgs" src="Ellipse 14.png" alt="">`
                            body.innerHTML = `<span class="arrow">&leftarrow;</span>
                            <div class="avat">${add.innerHTML}</div>
                            <input type="text" placeholder="Type your name...">
                            <button class="next">Next</button>`

                            const input = document.querySelector("input")
                            const next = document.querySelector(".next")
       
                            let ran = Math.floor(Math.random() * arr.length)
                            gameCredComp.img = arr[ran]
                           console.log(gameCredComp)
                           gameCredPlayer.playName = input.value
       
                            next.addEventListener("click", ()=>{
                                   body2.innerHTML = `<div class="boards">
                                   <div class="score--boards">
                                          <div><span class="score--1">0</span></div>
                                          <span class="sym">:</span>
                                          <div><span class="score--2">0</span></div>
                                   </div>
                                   <div class="dice--board"><img class="dice" src="./diceImg/dice1.png"></div>
                                   <button class="roll">Roll Dice</button>
                            </div>
                            <div class="cont">
                                   <div class="first-cont">
                                          <span class="player1">${input.value}</span>
                                   <div class="cont--div">${add.innerHTML}</div>
                                   <span class="cont__span-time">Your turn!!</span>
                                   </div>
                                   <div class="line"></div>
                                   <div class="second-cont">
                                          <span class="player2">${gameCredComp.playName}</span>
                                   <div class="cont--div">${gameCredComp.img}</div>
                                   <span class="cont__span-time2">Wait...</span>
                                   </div>
                            </div>`

                            const roll = document.querySelector(".roll")
                            const diceBoard = document.querySelector(".dice")
                            const score1 = document.querySelector(".score--1")
                            const score2 = document.querySelector(".score--2")
                            const firstCont = document.querySelector(".first-cont")
                            const secondCont = document.querySelector(".second-cont")
                            const timeText = document.querySelector(".cont__span-time")
              const timeText2 = document.querySelector(".cont__span-time2")



              // timeText.innerHTML = "Your turn!!"
              //        timeText2.innerHTML = "Wait..."

              let scores = 0
              let scores2 = 0

              
                            roll.addEventListener("click", (e)=>{
                                   e.preventDefault()
                                   firstCont.style.opacity = "100%"
                                   secondCont.style.opacity = "50%"
                                   timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."
                                   // computer logic
                                   setTimeout(() => {
                                          firstCont.style.opacity = "50%"
                                          secondCont.style.opacity = "100%"
                     timeText2.innerHTML = "Your turn!!"
                     timeText.innerHTML = "Wait..."
                                   }, 1000);
                                   setTimeout(() => {
                                          firstCont.style.opacity = "100%"
                                          secondCont.style.opacity = "50%"
                                   timeText.innerHTML = "Your turn!!"
                                   timeText2.innerHTML = "Wait..."
                                   }, 2000)
                                   const rann = Math.floor(Math.random() * 6) + 1
                     scores += rann
                     score1.innerHTML = scores
                     diceBoard.src = `./diceImg/dice${rann}.png`
                     if(score1.innerHTML >= 100){
                            body2.innerHTML = `<div class="winning--cont">
                            <span class="player1">${input.value}</span>
                     <div class="winning--img">${gameCredPlayer.img}</div>
                     <span class="winning--text">You win!</span>
                     </div>`
                     }

                     setTimeout(() => {
                            const rann2 = Math.floor(Math.random() * 6) + 1
                     scores2 += rann2
                     score2.innerHTML = scores2
                     diceBoard.src = `./diceImg/dice${rann2}.png`
                     if(score2.innerHTML >= 100){
                            body2.innerHTML = ` <div class="winning--cont">
                            <span class="player1">${gameCredComp.playName}</span>
                     <div class="winning--img">${gameCredComp.img}</div>
                     <span class="winning--text">You win!</span>
                     </div>`
                     }
                     }, 1000);       
                            })
                            })
                     })

                     const images = document.querySelectorAll(".img")

                      images.forEach(img =>{
                     img.addEventListener("click", ()=>{
                            gameCredPlayer.img = img.innerHTML
                     console.log(gameCredPlayer)
                     let ran = Math.floor(Math.random() * arr.length)
               gameCredComp.img = arr[ran]
              //  gameCredPlayer.img = img.innerHTML
               body.innerHTML = `<span class="arrow">&leftarrow;</span>
               <div class="avat">${gameCredPlayer.img}</div>
               <input type="text" placeholder="Type your name...">
               <button class="next">Next</button>`

               const input = document.querySelector("input")
               const next = document.querySelector(".next")
               gameCredComp.img = arr[ran]
              console.log(gameCredComp)
              gameCredPlayer.playName = input.value

               next.addEventListener("click", ()=>{
                      body2.innerHTML = `<div class="boards">
                      <div class="score--boards">
                             <div><span class="score--1">0</span></div>
                             <span class="sym">:</span>
                             <div><span class="score--2">0</span></div>
                      </div>
                      <div class="dice--board"><img class="dice" src="./diceImg/dice1.png"></div>
                      <button class="roll">Roll Dice</button>
               </div>
               <div class="cont">
                      <div class="first-cont">
                             <span class="player1">${input.value}</span>
                      <div class="cont--div">${gameCredPlayer.img}</div>
                      <span class="cont__span-time">Your turn!!</span>
                      </div>
                      <div class="line"></div>
                      <div class="second-cont">
                             <span class="player2">${gameCredComp.playName}</span>
                      <div class="cont--div">${gameCredComp.img}</div>
                      <span class="cont__span-time2">Wait...</span>
                      </div>
               </div>`

               const roll = document.querySelector(".roll")
               const diceBoard = document.querySelector(".dice")
               const score1 = document.querySelector(".score--1")
               const score2 = document.querySelector(".score--2")
               const firstCont = document.querySelector(".first-cont")
               const secondCont = document.querySelector(".first-cont")
               const timeText = document.querySelector(".cont__span-time")
              const timeText2 = document.querySelector(".cont__span-time2")

              timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."

                     let scores = 0
                     let scores2 = 0

                     
               roll.addEventListener("click", (e)=>{
                     e.preventDefault()
                     firstCont.style.opacity = "100%"
                     secondCont.style.opacity = "50%"
                     timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."
                     setTimeout(() => {
                            firstCont.style.opacity = "50%"
                            secondCont.style.opacity = "100%"
                      timeText2.innerHTML = "Your turn!!"
                     timeText.innerHTML = "Wait..."
                     }, 1000);
                     setTimeout(() => {
                            firstCont.style.opacity = "100%"
                            secondCont.style.opacity = "50%"
                     timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."
                     }, 2000);
                    
                     const rann = Math.floor(Math.random() * 6) + 1
                     scores += rann
                     score1.innerHTML = scores
                     diceBoard.src = `./diceImg/dice${rann}.png`
                     if(score1.innerHTML >= 100){
                            body2.innerHTML = `<div class="winning--cont">
                            <span class="player1">${input.value}</span>
                     <div class="winning--img">${gameCredPlayer.img}</div>
                     <span class="winning--text">You win!</span>
                     </div>`
                     }

                     setTimeout(() => {
                            const rann2 = Math.floor(Math.random() * 6) + 1
                     scores2 += rann2
                     score2.innerHTML = scores2
                     diceBoard.src = `./diceImg/dice${rann2}.png`
                     if(score2.innerHTML >= 100){
                            body2.innerHTML = ` <div class="winning--cont">
                            <span class="player1">${gameCredComp.playName}</span>
                     <div class="winning--img">${gameCredComp.img}</div>
                     <span class="winning--text">You win!</span>
                     </div>`
                     }
                     }, 1000);
               })
               
               })
        console.log(gameCredPlayer)
              console.log(gameCredComp)
                     
                     })
              })
              })  
       })
       // third screen
       images.forEach(img =>{
              img.addEventListener("click", ()=>{
              
                     gameCredPlayer.img = img.innerHTML
                     body.innerHTML = `<span class="arrow">&leftarrow;</span>
                     <div class="avat">${gameCredPlayer.img}</div>
                     <input type="text" placeholder="Type your name...">
                     <button class="next">Next</button>`

                     const input = document.querySelector("input")
                     const next = document.querySelector(".next")

                     let ran = Math.floor(Math.random() * arr.length)
                     gameCredComp.img = arr[ran]
                    console.log(gameCredComp)
                    gameCredPlayer.playName = input.value

                     next.addEventListener("click", ()=>{
                            body2.innerHTML = `<div class="boards">
                            <div class="score--boards">
                                   <div><span class="score--1">0</span></div>
                                   <span class="sym">:</span>
                                   <div><span class="score--2">0</span></div>
                            </div>
                            <div class="dice--board"><img class="dice" src="./diceImg/dice1.png"></div>
                            <button class="roll">Roll Dice</button>
                     </div>
                     <div class="cont">
                            <div class="first-cont">
                                   <span class="player1">${input.value}</span>
                            <div class="cont--div">${gameCredPlayer.img}</div>
                            <span class="cont__span-time">Your turn!!</span>
                            </div>
                            <div class="line"></div>
                            <div class="second-cont">
                                   <span class="player2">${gameCredComp.playName}</span>
                            <div class="cont--div">${gameCredComp.img}</div>
                            <span class="cont__span-time2">Wait...</span>
                            </div>
                     </div>`


                     const roll = document.querySelector(".roll")
                     const diceBoard = document.querySelector(".dice")
                     const score1 = document.querySelector(".score--1")
                     const score2 = document.querySelector(".score--2")
                     const firstCont = document.querySelector(".first-cont")
                     const secondCont = document.querySelector(".second-cont")
                     const timeText = document.querySelector(".cont__span-time")
              const timeText2 = document.querySelector(".cont__span-time2")

              timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."

                     let scores = 0
                     let scores2 = 0


                     roll.addEventListener("click", (e)=>{
                            e.preventDefault()
                            firstCont.style.opacity = "100%"
                     secondCont.style.opacity = "50%"
                     timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."
                            setTimeout(() => {
                                   firstCont.style.opacity = "50%"
                                   secondCont.style.opacity = "100%"
                                   timeText2.innerHTML = "Your turn!!"
                     timeText.innerHTML = "Wait..."
                            }, 1000);
                            setTimeout(() => {
                                   firstCont.style.opacity = "100%"
                                   secondCont.style.opacity = "50%"
                            timeText.innerHTML = "Your turn!!"
                            timeText2.innerHTML = "Wait..."
                            }, 2000);
                            const rann = Math.floor(Math.random() * 6) + 1
                     scores += rann
                     score1.innerHTML = scores
                     diceBoard.src = `./diceImg/dice${rann}.png`
                     if(score1.innerHTML >= 100){
                            body2.innerHTML = `<div class="winning--cont">
                            <span class="player1">${input.value}</span>
                     <div class="winning--img">${gameCredPlayer.img}</div>
                     <span class="winning--text">You win!</span>
                     </div>`
                     }

                     setTimeout(() => {
                            const rann2 = Math.floor(Math.random() * 6) + 1
                     scores2 += rann2
                     score2.innerHTML = scores2
                     diceBoard.src = `./diceImg/dice${rann2}.png`
                     if(score2.innerHTML >= 100){
                            body2.innerHTML = ` <div class="winning--cont">
                            <span class="player1">${gameCredComp.playName}</span>
                     <div class="winning--img">${gameCredComp.img}</div>
                     <span class="winning--text">You win!</span>
                     </div>`
                     }
                     }, 1000); 
                     })
                     })
              console.log(gameCredPlayer)

             

              const arrow = document.querySelector(".arrow");
       arrow.addEventListener("click", ()=>{
                            body.innerHTML = `<span class="arrow">&leftarrow;</span>
                            <h1>Select your avartar</h1>
                            <div class="avartars">
                            <div class="img"><img class="imgs size" src="Ellipse 10.png" alt="" width="300" height="300"></div>
                            <div class="img"><img class="imgs size" src="Ellipse 14-2.png" alt="" width="300" height="300"></div>
                            <div class="img"><img class="imgs size" src="Ellipse 14-1.png" alt="" width="300" height="300"></div>
                            <div class="img"><img class="imgs size" src="Ellipse 14-3.png" alt="" width="300" height="300"></div>
                            <div class="img"><img class="imgs size" src="Ellipse 14-4.png" alt="" width="300" height="300"></div>
                            <div class="img"><img class="imgs size" src="Ellipse 14-5.png" alt="" width="300" height="300"></div>
                            <div class="add">&plus;<span>Add</span></div>
                            </div>`

       const arrow = document.querySelector(".arrow");
       const images = document.querySelectorAll(".img")

       arrow.addEventListener("click", ()=>{
              body.innerHTML = ` <h1>Roll the dice!</h1>
              <a><button class="playGame">Play</button></a>`
       })
                            images.forEach(img =>{
                                   img.addEventListener("click", ()=>{
                                          gameCredPlayer.img = img.innerHTML
                                          body.innerHTML = `<span class="arrow">&leftarrow;</span>
                                          <div class="avat">${gameCredPlayer.img}</div>
                                          <input type="text" placeholder="Type your name...">
                                          <button class="next">Next</button>`
                                   console.log(gameCredPlayer)
              let ran = Math.floor(Math.random() * arr.length)
               gameCredComp.img = arr[ran]
              console.log(gameCredComp)
              gameCredPlayer.playName = input.value

              const input = document.querySelector("input")
                     const next = document.querySelector(".next")

                     next.addEventListener("click", ()=>{
                            body2.innerHTML = `<div class="boards">
                            <div class="score--boards">
                                   <div><span class="score--1">0</span></div>
                                   <span class="sym">:</span>
                                   <div><span class="score--2">0</span></div>
                            </div>
                            <div class="dice--board"><img class="dice" src="./diceImg/dice1.png"></div>
                            <button class="roll">Roll Dice</button>
                     </div>
                     <div class="cont">
                            <div class="first-cont">
                                   <span class="player1">${input.value}</span>
                            <div class="cont--div">${gameCredPlayer.img}</div>
                            <span class="cont__span-time">Your turn!!</span>
                            </div>
                            <div class="line"></div>
                            <div class="second-cont">
                                   <span class="player2">${gameCredComp.playName}</span>
                            <div class="cont--div">${gameCredComp.img}</div>
                            <span class="cont__span-time2">Wait...</span>
                            </div>
                     </div>`

              const roll = document.querySelector(".roll")
              const diceBoard = document.querySelector(".dice")
              const score1 = document.querySelector(".score--1")
              const score2 = document.querySelector(".score--2")
              const firstCont = document.querySelector(".first-cont")
              const secondCont = document.querySelector(".second-cont")
              const timeText = document.querySelector(".cont__span-time")
              const timeText2 = document.querySelector(".cont__span-time2")
             
                     timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."

                     let scores = 0
                     let scores2 = 0

                     

              roll.addEventListener("click", (e)=>{
                     e.preventDefault
                     firstCont.style.opacity = "100%"
                     secondCont.style.opacity = "50%"
                     timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."
                     setTimeout(() => {
                            firstCont.style.opacity = "50%"
                            secondCont.style.opacity = "100%"
                            timeText2.innerHTML = "Your turn!!"
                     timeText.innerHTML = "Wait..."
                     }, 1000);
                     setTimeout(() => {
                            firstCont.style.opacity = "100%"
                            secondCont.style.opacity = "50%"
                     timeText.innerHTML = "Your turn!!"
                     timeText2.innerHTML = "Wait..."
                     }, 2000);
                     const rann = Math.floor(Math.random() * 6) + 1
                     scores += rann
                     score1.innerHTML = scores
                     diceBoard.src = `./diceImg/dice${rann}.png`
                     if(score1.innerHTML >= 100){
                            body2.innerHTML = `<div class="winning--cont">
                            <span class="player1">${input.value}</span>
                     <div class="winning--img">${gameCredPlayer.img}</div>
                     <span class="winning--text">You win!</span>
                     </div>`
                     }
                     setTimeout(() => {
              
                            const rann2 = Math.floor(Math.random() * 6) + 1
                     scores2 += rann2
                     score2.innerHTML = scores2
                     diceBoard.src = `./diceImg/dice${rann2}.png`
                     if(score2.innerHTML >= 100){
                            body2.innerHTML = ` <div class="winning--cont">
                            <span class="player1">${gameCredComp.playName}</span>
                     <div class="winning--img">${gameCredComp.img}</div>
                     <span class="winning--text">You win!</span>
                     </div>`
                     }
                     }, 1000);  
              })
                     })
               })
                     })
              })  
       })
})
})