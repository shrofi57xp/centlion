for(let i =1; i<10;i++)
{
    comeon[i] =document.getElementById('item1'+i).innerHTML;
}
 if(comeon[1]==comeon[2]&& comeon[2]==comeon[3]&& comeon[1]!='')
{end(1,2,3);}
 else if(comeon[4]==comeon[5]&& comeon[5]==comeon[6]&& comeon[6]!='')
{end(4,5,6);}
 else if(comeon[7]==comeon[8]&& comeon[8]==comeon[9]&& comeon[8]!='')
{end(7,8,9);}
 else if(comeon[1]==comeon[5]&& comeon[5]==comeon[9]&& comeon[1]!='')
{end(1,5,9);}
 else if(comeon[3]==comeon[5]&& comeon[5]==comeon[7]&& comeon[3]!='')
{end(3,5,7);}
 else if(comeon[1]==comeon[4]&& comeon[4]==comeon[7]&& comeon[1]!='')
{end(1,4,7);}   
 else if(comeon[2]==comeon[5]&& comeon[5]==comeon[8]&& comeon[2]!='')
{end(2,5,8);}
 else  if(comeon[3]==comeon[6]&& comeon[6]==comeon[9]&& comeon[3]!='')
{end(3,6,9);}
















function end (num1,num2,num3){
    
    two.innerHTML= `${comeon[num]} winnner`;
    document.getElementById('a'+num1).style.background= '#000';
    document.getElementById('a'+num2).style.background= '#000';
    document.getElementById('a'+num3).style.background= '#000';

    setInterval(function (){two.innerHTML +='.'},1000);
    setTimeout(function () {location.reload()},4000);
     
}
