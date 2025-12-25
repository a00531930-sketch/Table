function Table()
{
    console.log('Call')
    var n=document.getElementById('input1').value 
    var res=document.getElementById('table')
    var a=parseInt(n)
    var html=``
    for(let i=1;i<=10;i++)
    {
        html+=`<h4>${a} * ${i} = ${a*i}</h4>`
    }
    res.innerHTML=html
}