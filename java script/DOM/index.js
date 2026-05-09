function submit()
{
   console.log("submite button clicked") 
   const fn = document.getElementById("fullName").value ;
   console.log(fn)
   document.getElementById("my Data").innerText=fn; 
   document.getElementById("fullName").value="" ;
}