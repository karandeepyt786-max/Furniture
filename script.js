function DBTN(){
   document.getElementsByClassName("SliderAnimationTop")[0].style.display="none"
   document.getElementsByClassName("Container")[0].style.gridTemplateRows="0px 70px auto 100px"
}


function ag(){
   console.log("again start")
}

// Main1D1RightOppositeBtnLeft
// Main1D1RightOppositeBtnRight

// document.getElementsByClassName("Main1D1RightOppositeBtnLeft")[0].style.opacity=0.2
// document.getElementsByClassName("Main1D1RightOppositeBtnRight")[0].style.opacity=0.2


let dd=setInterval(()=>{



let inte2=setTimeout(()=>{
   document.getElementsByClassName("Main1D1")[0].style.display="none"


},3000)

let inte3=setTimeout(()=>{
   document.getElementsByClassName("Main1D2")[0].style.display="block"

document.getElementsByClassName("Main1D1RightOppositeBtnLeft")[0].style.opacity=1
document.getElementsByClassName("Main1D1RightOppositeBtnLeft")[1].style.opacity=1
document.getElementsByClassName("Main1D1RightOppositeBtnLeft")[2].style.opacity=1


},3000)

let inte4=setTimeout(()=>{
   document.getElementsByClassName("Main1D2")[0].style.display="none"
},6000)

let inte5=setTimeout(()=>{
   document.getElementsByClassName("Main1D3")[0].style.display="block"

   document.getElementsByClassName("Main1D1RightOppositeBtnRight")[2].style.opacity=0.2
   document.getElementsByClassName("Main1D1RightOppositeBtnRight")[0].style.opacity=1
   document.getElementsByClassName("Main1D1RightOppositeBtnRight")[1].style.opacity=1
   

   
},6000)

let inte6=setTimeout(()=>{ 
   document.getElementsByClassName("Main1D3")[0].style.display="none"
   document.getElementsByClassName("Main1D1")[0].style.display="block"
document.getElementsByClassName("Main1D1RightOppositeBtnLeft")[0].style.opacity=0.2
document.getElementsByClassName("Main1D1RightOppositeBtnLeft")[1].style.opacity=1
document.getElementsByClassName("Main1D1RightOppositeBtnLeft")[2].style.opacity=1

document.getElementsByClassName("Main1D1RightOppositeBtnRight")[0].style.opacity=1


},9000)
},9000)

async function rk(){
 clearInterval(inte1)
 clearInterval(inte2)
 clearInterval(inte3)
 clearInterval(inte4)
 clearInterval(inte5)
 clearInterval(inte6)
}

setInterval(() => {
   ag()
}, 4000);



let count2=0;
function ClickLeft(){
   console.log("left")

    count2++
   console.log(count2)
   if(count2==1){

      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[0].classList.toggle("fixedTranslteRight1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[1].classList.toggle("fixedTranslteRight1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[2].classList.toggle("fixedTranslteRight1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[3].classList.toggle("fixedTranslteRight1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[4].classList.toggle("fixedTranslteRight1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[5].classList.toggle("fixedTranslteRight1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[6].classList.toggle("fixedTranslteRight1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[7].classList.add("fixedTranslteRight1")

      document.querySelector(".LineAniWali").classList.toggle("AddWidthLeftBtn")

   }

   if(count2==2){
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[0].classList.toggle("fixedTranslteRight2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[1].classList.toggle("fixedTranslteRight2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[2].classList.toggle("fixedTranslteRight2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[3].classList.toggle("fixedTranslteRight2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[4].classList.toggle("fixedTranslteRight2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[5].classList.toggle("fixedTranslteRight2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[6].classList.toggle("fixedTranslteRight2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[7].classList.toggle("fixedTranslteRight2")
  
    document.querySelector(".LineAniWali").classList.add("AddWidthLeftBtn2")
   }
   console.log("Right")

}













let count=0

function ClickRight(){
   count++
   console.log(count)
   if(count==1){

      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[0].classList.toggle("fixedTranslteLeft1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[1].classList.toggle("fixedTranslteLeft1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[2].classList.toggle("fixedTranslteLeft1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[3].classList.toggle("fixedTranslteLeft1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[4].classList.toggle("fixedTranslteLeft1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[5].classList.toggle("fixedTranslteLeft1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[6].classList.toggle("fixedTranslteLeft1")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[7].classList.toggle("fixedTranslteLeft1")

      document.querySelector(".LineAniWali").classList.toggle("AddWidth")
   }

   if(count==2){
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[0].classList.toggle("fixedTranslteLeft2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[1].classList.toggle("fixedTranslteLeft2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[2].classList.toggle("fixedTranslteLeft2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[3].classList.toggle("fixedTranslteLeft2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[4].classList.toggle("fixedTranslteLeft2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[5].classList.toggle("fixedTranslteLeft2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[6].classList.toggle("fixedTranslteLeft2")
      document.querySelectorAll(".Main2MiddleTierItemsTier1Box")[7].classList.toggle("fixedTranslteLeft2")

      document.querySelector(".LineAniWali").classList.add("AddWidth2")


   }
   console.log("Right")

}

document.getElementsByClassName("Main2DownTierLeft")[0].addEventListener('click',()=>{
   console.log("click now")
})

let Main4=document.getElementsByClassName("Main4")[0]

let CirBox1=document.getElementsByClassName("Main4Circle1")[0]
let CirBox2=document.getElementsByClassName("Main4Circle2")[0]
let CirBox3=document.getElementsByClassName("Main4Circle3")[0]
let CirBox4=document.getElementsByClassName("Main4Circle4")[0]
let CirBox5=document.getElementsByClassName("Main4Circle5")[0]

let CirBoxhide1=document.getElementsByClassName("Main4Main1boxclickBox1")[0]
let CirBoxhide2=document.getElementsByClassName("Main4Main1boxclickBox2")[0]
let CirBoxhide3=document.getElementsByClassName("Main4Main1boxclickBox3")[0]
let CirBoxhide4=document.getElementsByClassName("Main4Main1boxclickBox4")[0]
let CirBoxhide5=document.getElementsByClassName("Main4Main1boxclickBox5")[0]




CirBox1.addEventListener("click",()=>{
   CirBoxhide1.style.opacity=1
})

CirBox2.addEventListener("click",()=>{
   CirBoxhide2.style.opacity=1
})

CirBox3.addEventListener("click",()=>{
   CirBoxhide3.style.opacity=1
})

CirBox4.addEventListener("click",()=>{
   CirBoxhide4.style.opacity=1
})

CirBox5.addEventListener("click",()=>{
   CirBoxhide5.style.opacity=1
})

// Main4.addEventListener("click",()=>{
//    CirBoxhide1.style.opacity=0
//    CirBoxhide2.style.opacity=0
//    CirBoxhide3.style.opacity=0
//    CirBoxhide4.style.opacity=0
//    CirBoxhide5.style.opacity=0
// })




//Toggle  MoVingCircle

let BTN1=document.getElementsByClassName("Main6Container2Box1Circlle2")[0]

let BTN2 =document.getElementsByClassName("Main6Container2Box1Circlle1")[0]

BTN1.addEventListener("click",()=>
{
   console.log("now clicked")

   document.getElementsByClassName("DetailBox2")[0].classList.toggle("displayNone")

if(document.getElementsByClassName("DetailBox2")[0].classList[1]=="displayNone"){
    document.getElementsByClassName("FullCirAndDetBox2 ")[0].style.width="120px"
}
else{
      document.getElementsByClassName("FullCirAndDetBox2 ")[0].style.width="340px"

}
})

BTN2.addEventListener("click",()=>
{
   console.log("now clicked 2")
document.getElementsByClassName("DetailBox1 ")[0].classList.toggle("displayNone")
})






let leftSmallImgbtn=document.getElementsByClassName("Main6Container2Box2ContentArrowLeft")[1]
let rightSmallImgbtn=document.getElementsByClassName("Main6Container2Box2ContentArrowRight")[0]

leftSmallImgbtn.addEventListener("click",()=>{
   console.log("Left click")
    document.getElementsByClassName("Main6Container2Container1")[0].style.transform="translateX(0)"
   document.getElementsByClassName("Main6Container2Container1")[0].style.transition="transform 500ms "
   document.getElementsByClassName("Main6Container2Container1")[1].style.transform="translateX(0)"
   document.getElementsByClassName("Main6Container2Container1")[1].style.transition="transform 500ms "
})

rightSmallImgbtn.addEventListener("click",()=>{
   console.log("Right click")
   document.getElementsByClassName("Main6Container2Container1")[0].style.transform="translateX(-494px)"
   document.getElementsByClassName("Main6Container2Container1")[0].style.transition="transform 500ms "
   document.getElementsByClassName("Main6Container2Container1")[1].style.transform="translateX(-494px)"
   document.getElementsByClassName("Main6Container2Container1")[1].style.transition="transform 500ms "
})

let Left7=document.getElementsByClassName("Main7ArrowsLeft")[0]

let Right7=document.getElementsByClassName("Main7ArrowsRight")[0]

let All7Counts=document.getElementsByClassName("AllBoxesMain7")[0].querySelectorAll(".Main7Boxes")



console.log(All7Counts.length)

let index2=0

Left7.addEventListener("click",()=>{
   console.log("Left Click")

if(index2==0){
     All7Counts.forEach((ite)=>{
ite.style.transform=`translateX(0)`
ite.style.transition=` 500ms `
})

}





  if(index2>=1 ){
   index2--
 All7Counts.forEach((ite)=>{
ite.style.transform=`translateX(-${index2*100}%)`
ite.style.transition=` 500ms `
})
}

if(index2==0){
   document.getElementsByClassName("Main7ArrowsDots1")[0].style.color="white"
   document.getElementsByClassName("Main7ArrowsDots2")[0].style.color="rgba(255, 255, 255, 0.349)"
   document.getElementsByClassName("Main7ArrowsDots3")[0].style.color="rgba(255, 255, 255, 0.349)"
}
if(index2==1){
   document.getElementsByClassName("Main7ArrowsDots1")[0].style.color="rgba(255, 255, 255, 0.349)"
   document.getElementsByClassName("Main7ArrowsDots2")[0].style.color="white"
   document.getElementsByClassName("Main7ArrowsDots3")[0].style.color="rgba(255, 255, 255, 0.349)"
}



})

Right7.addEventListener("click",()=>{
   console.log("Right Click")
  if(index2<=All7Counts.length-2){
   index2++

if(index2==1){
   document.getElementsByClassName("Main7ArrowsDots1")[0].style.color="rgba(255, 255, 255, 0.349)"
   document.getElementsByClassName("Main7ArrowsDots2")[0].style.color="white"
   document.getElementsByClassName("Main7ArrowsDots3")[0].style.color="rgba(255, 255, 255, 0.349)"
}
if(index2==2){
   document.getElementsByClassName("Main7ArrowsDots1")[0].style.color="rgba(255, 255, 255, 0.349)"
   document.getElementsByClassName("Main7ArrowsDots2")[0].style.color="rgba(255, 255, 255, 0.349)"
   document.getElementsByClassName("Main7ArrowsDots3")[0].style.color="white"
}



   All7Counts.forEach((ite)=>{
ite.style.transform=`translateX(-${index2*100}%)`
ite.style.transition=` 500ms `
})





   console.log(index2)
  }
})