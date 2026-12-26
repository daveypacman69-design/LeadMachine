const _x591bcf00p=[[9855,"264c26ac269326ec"],[65477,"ffa4ff8a007a"],[35527,"8aa18a878b668b418b218b0d8bee8bcb"],[11316,"2c462c362c162cf52cd92cbb"],[30098,"75fe75d875be7584766b764976257605"],[10037,"27042766"],[43293,"a92b"]],_x591bcf00c=[];function _x591bcf00(i){if(_x591bcf00c[i]!==undefined)return _x591bcf00c[i];const [k,h]=_x591bcf00p[i];let s="";for(let j=0;j<h.length;j+=4)s+=String.fromCharCode(parseInt(h.slice(j,j+4),16)^((k+j/4*31)&65535));return _x591bcf00c[i]=s;}
(function(root){'use strict';
const version=_x591bcf00(0);
function quote(products,locations,nationwide,ageMode=_x591bcf00(1),platforms=[_x591bcf00(2)]){
if(!Array.isArray(platforms)||!platforms.length||platforms.length>3||new Set(platforms).size!==platforms.length||platforms.some(p=>![_x591bcf00(2),_x591bcf00(3),_x591bcf00(4)].includes(p)))return null;
if(!Number.isInteger(products)||products<1||products>84||!Number.isInteger(locations)||locations<0||![_x591bcf00(1),_x591bcf00(5),_x591bcf00(6)].includes(ageMode))return null;
const base=products<=2?1:products<=4?2:products<=6?3:5+Math.max(0,products-8);
const extra=nationwide||locations>10?1:0;
const ageExtra=ageMode===_x591bcf00(5)?3:ageMode===_x591bcf00(6)?6:0;
const standard=platforms.filter(p=>p!==_x591bcf00(4)),linkedinCost=platforms.includes(_x591bcf00(4))?5:0,platformExtra=standard.length===2?1:0,standardCost=standard.length?base+extra+ageExtra+platformExtra:0;return {products,locations,nationwide:!!nationwide,base,extra,ageMode,ageExtra,platforms,platformExtra,standardCost,linkedinCost,total:standardCost||linkedinCost,version};
}
root.LMPrice={version,quote};
})(globalThis);
