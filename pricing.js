/* LeadMachine V29.0 production build: encoded strings, not encryption. */

const _lm29pricingjsp=[[94,"006c004400b2008b"]],_lm29pricingjsc=[];function _lm29pricingjsd(i){if(_lm29pricingjsc[i]!==void 0)return _lm29pricingjsc[i];const [k,h]=_lm29pricingjsp[i];let s="";for(let j=0;j<h.length;j+=4)s+=String.fromCharCode(parseInt(h.slice(j,j+4),16)^((k+j/4*31)&65535));return _lm29pricingjsc[i]=s;}
(function(root){'use strict';
const version=_lm29pricingjsd(0);
function quote(products,locations,nationwide){
if(!Number.isInteger(products)||products<1||products>84||!Number.isInteger(locations)||locations<0)return null;
const base=products<=2?1:products<=4?2:products<=6?3:5+Math.max(0,products-8);
const extra=nationwide||locations>10?1:0;
return {products,locations,nationwide:!!nationwide,base,extra,total:base+extra,version};
}
root.LMPrice={version,quote};
})(globalThis);
