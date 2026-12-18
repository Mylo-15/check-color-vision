const fs=require("fs"),vm=require("vm"),assert=require("assert/strict");
const html=fs.readFileSync(require('node:path').join(__dirname, '../assets/ColorVision.html'),"utf8");
class El {
 constructor(){this.dataset={};this.value="";this.hidden=false;this.checked=false;this.children=[];this.style={};this.classList={toggle:(c,v)=>{this[c]=v}}}
 appendChild(e){this.children.push(e)}
 append(...e){this.children.push(...e)}
 replaceChildren(...e){this.children=e}
 setAttribute(n,v){this[n]=v}
 select(){this.selected=true}
}
const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
assert.equal(new Set(ids).size,ids.length);
const all=Object.fromEntries(ids.map(k=>[k,new El]));
const tabs=Array.from(html.matchAll(/data-page="([^"]+)"/g),m=>{let b=new El;b.dataset.page=m[1];return b});
const $=s=>{assert(Object.hasOwn(all,s),s);return all[s]};
const doc={getElementById:$,createElement:t=>new El(),querySelectorAll:()=>tabs};
$("axis").value="0";$("scale").value="100";
let cb="";
let env=vm.createContext({document:doc,navigator:{clipboard:{writeText:async s=>{cb=s}}}});
const run=str=>vm.runInContext(str,env);
assert(!/<img\b|\bfetch\s*\(|localStorage|sessionStorage|XMLHttpRequest|new Image/i.test(html));
run(html.split('<script>')[1].split('</script>')[0]);

const press=id=>{assert(!$(id).disabled,id);$(id).onclick()};
function answer(s){$("entry").value=s;$("quizform").onsubmit({preventDefault(){}})}
async function check(){
assert.equal(tabs.length,4);for(const opt of tabs){opt.onclick();assert(!$(opt.dataset.page).hidden)}
tabs[0].onclick();press("start");press("missing");assert(!$("result").hidden);assert($("readout").textContent.includes("示范"));
press("resume");answer("12");assert.equal($("well").children[1].href.endsWith("plates-4.png"),true);press("missing");press("prev");answer("83");press("none");press("missing");press("omit");press("fuzzy");for(const value of ["31", "88", "66", "77"])answer(value);
let s=$("answers").value;
for(const match of ["第2张（原版4） 83","第3张（原版7） 看见图但无数字","第4张（原版12） 图片未显示","第5张（原版15） 跳过","第6张（原版20） 看不清","第10张（原版25） 77"])assert(s.includes(match),match);
assert(!$("extra").hidden);await $("copy").onclick();assert.equal(cb,s);press("extra");answer("99");press("omit");$("unclear").checked=true;answer("80");press("finish");assert($("answers").value.includes("第13张（原版8） 疑似80"));press("resume");
for(let i=13;i<=25;i++)answer("99");assert.equal(new Set(run('order')).size,25);assert.equal($("answers").value.split("\n").length,26);
press("reset");assert.equal($("answers").value,"");assert.equal(run("log.length"),0);
for(let i=0;i<20;i++){
 press('again');press("pass");press("undo");
 for(let k=0;k<12;k++){const boxes=$("choices").children;assert.equal(boxes.length,3);const cols=boxes.map(b=>b.children[0].style.backgroundColor);assert.equal(new Set(cols).size,2);boxes[cols.findIndex(c=>cols.indexOf(c)===cols.lastIndexOf(c))].onclick()}
 assert.equal($("qresult").textContent.match(/找到/g).length,12);
}
for(let i=0;i<3;i++)for(let j=0;j<=10;j++){
 $("axis").value=i;$("scale").value=j*10;$("scale").oninput();assert.equal($("pairs").children.length,20);
 for(const el of $("pairs").children.filter(x=>x.className==="pair"))for(const sp of el.children)assert.match(sp.style.backgroundColor,/^#[a-f0-9]{6}$/)
}
assert.equal(run("sim('D9404F',10)"),"#91844b");assert.equal(run("sim('299C44',10)"),"#91844b");
assert.equal(run("sim('8D4CCC',10)"),"#296dc9");
console.log("Verified all tabs, missing images, external links, control, edit, blank, uncertainty, skip, copy, 25 unique images, reset, 240 practice trials and 33 simulator settings");
}
check();
