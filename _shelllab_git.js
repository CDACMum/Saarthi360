var ShellLab=(()=>{var it=Object.defineProperty;var an=Object.getOwnPropertyDescriptor;var cn=Object.getOwnPropertyNames;var ln=Object.prototype.hasOwnProperty;var fn=(n,t)=>{for(var e in t)it(n,e,{get:t[e],enumerable:!0})},un=(n,t,e,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of cn(t))!ln.call(n,r)&&r!==e&&it(n,r,{get:()=>t[r],enumerable:!(s=an(t,r))||s.enumerable});return n};var hn=n=>un(it({},"__esModule",{value:!0}),n);var ns={};fn(ns,{VERSION:()=>Gn,describe:()=>es,grade:()=>Jn,lint:()=>Qn,parseSpec:()=>He,run:()=>rt,runForDisplay:()=>Zn,splitArgs:()=>rn,validateSpec:()=>ts});var ne=class extends Error{constructor(t,e,s,r){super(t),this.line=e,this.col=s,this.pos=r,this.name="SyntaxError"}},Ot=new Set(["if","then","elif","else","fi","for","in","do","done","while","until","case","esac","function","{","}","!","[[","]]","select","time"]),Nt=["&&","||",";;&",";;",";&","|&","<<<","<<-","<<",">>","&>>","&>","<&",">&","<>",">|","(",")","|","&",";","<",">"],Ct=new Set(["<<<","<<-","<<",">>","&>>","&>","<&",">&","<>",">|","<",">"]),dn=new Set([" ","	",`
`,";","&","|","<",">","(",")"]),Tt=/^([A-Za-z_][A-Za-z0-9_]*)(\[[^\]]*\])?(\+?)=/;function De(n){return new de(n).parseProgram()}var de=class{constructor(t){this.s=String(t).replace(/\r\n?/g,`
`),this.i=0,this.pendingHeredocs=[],this.lineStarts=[0];for(let e=0;e<this.s.length;e++)this.s[e]===`
`&&this.lineStarts.push(e+1)}lineOf(t){let e=0,s=this.lineStarts.length-1;for(;e<s;){let r=e+s+1>>1;this.lineStarts[r]<=t?e=r:s=r-1}return e+1}colOf(t){return t-this.lineStarts[this.lineOf(t)-1]}err(t,e=this.i){throw new ne(t,this.lineOf(e),this.colOf(e),e)}unexpected(t){t.kind==="eof"&&this.err("syntax error: unexpected end of file",this.s.length);let e=t.kind==="nl"?"newline":t.v;this.err(`syntax error near unexpected token \`${e}'`,t.pos)}skipBlanks(){let t=this.s;for(;;){let e=t[this.i];if(e===" "||e==="	"){this.i++;continue}if(e==="\\"&&t[this.i+1]===`
`){this.i+=2;continue}if(e==="#"){for(;this.i<t.length&&t[this.i]!==`
`;)this.i++;continue}break}}peek(){let t=this.i,e=this.next();return this.i=t,e}next(){this.skipBlanks();let t=this.s,e=this.i;if(e>=t.length)return{kind:"eof",pos:e};if(t[e]===`
`)return this.i++,{kind:"nl",pos:e};for(let r of Nt)if(t.startsWith(r,e))return this.i+=r.length,{kind:"op",v:r,pos:e};return{kind:"word",v:this.readWord(),pos:e}}newline(){this.i++,this.pendingHeredocs.length&&this.readHeredocs()}readHeredocs(){let t=this.pendingHeredocs;this.pendingHeredocs=[];for(let e of t){let s=[];for(;;){if(this.i>=this.s.length){e.body=s.join("");return}let r=this.s.indexOf(`
`,this.i);r<0&&(r=this.s.length);let i=this.s.slice(this.i,r);if(this.i=Math.min(r+1,this.s.length),e.strip&&(i=i.replace(/^\t+/,"")),i===e.delim)break;s.push(i+`
`)}e.body=s.join("")}}skipNewlines(){for(;;){if(this.skipBlanks(),this.s[this.i]===`
`){this.newline();continue}break}}readWord(){let t=this.s,e=this.i;for(;this.i<t.length;){let s=t[this.i];if(dn.has(s))break;if(s==="\\"){this.i+=2;continue}if(s==="'"){let r=t.indexOf("'",this.i+1);r<0&&this.err("unexpected EOF while looking for matching `''",e),this.i=r+1;continue}if(s==='"'){this.skipDq(e);continue}if(s==="`"){this.skipBacktick(e);continue}if(s==="$"){this.skipDollar(e);continue}if("?*+@!".includes(s)&&t[this.i+1]==="("&&(this.i>e||s!=="!"||/[^\s;&|()]/.test(t[this.i+2]||""))){this.i+=2;let r=1;for(;this.i<t.length&&r;){if(t[this.i]==="\\"){this.i+=2;continue}t[this.i]==="("?r++:t[this.i]===")"&&r--,this.i++}continue}this.i++}return t.slice(e,this.i)}skipDq(t){let e=this.s;for(this.i++;this.i<e.length;){let s=e[this.i];if(s==="\\"){this.i+=2;continue}if(s==='"'){this.i++;return}if(s==="`"){this.skipBacktick(t);continue}if(s==="$"){this.skipDollar(t);continue}this.i++}this.err("unexpected EOF while looking for matching `\"'",t)}skipBacktick(t){let e=this.s;for(this.i++;this.i<e.length;){if(e[this.i]==="\\"){this.i+=2;continue}if(e[this.i]==="`"){this.i++;return}this.i++}this.err("unexpected EOF while looking for matching ``'",t)}skipDollar(t){let e=this.s;if(e.startsWith("$((",this.i)){this.i+=3,this.skipBalanced("((","))",t);return}if(e.startsWith("$(",this.i)){this.i+=2,this.skipCmdSub(t);return}if(e.startsWith("${",this.i)){this.i+=2;let s=1;for(;this.i<e.length;){let r=e[this.i];if(r==="\\"){this.i+=2;continue}if(r==="'"){let i=e.indexOf("'",this.i+1);this.i=i<0?e.length:i+1;continue}if(r==='"'){this.skipDq(t);continue}if(r==="$"){this.skipDollar(t);continue}if(r==="{"&&s++,r==="}"&&(s--,!s)){this.i++;return}this.i++}this.err("unexpected EOF while looking for matching `}'",t)}this.i++}skipCmdSub(t){let e=this.s,s=1;for(;this.i<e.length;){let r=e[this.i];if(r==="\\"){this.i+=2;continue}if(r==="'"){let i=e.indexOf("'",this.i+1);if(i<0)break;this.i=i+1;continue}if(r==='"'){this.skipDq(t);continue}if(r==="`"){this.skipBacktick(t);continue}if(r==="$"){this.skipDollar(t);continue}if(r==="#"&&(this.i===0||/[\s;(]/.test(e[this.i-1]))){for(;this.i<e.length&&e[this.i]!==`
`;)this.i++;continue}if(r==="("&&s++,r===")"&&(s--,!s)){this.i++;return}this.i++}this.err("unexpected EOF while looking for matching `)'",t)}skipBalanced(t,e,s){let r=this.s,i=1;for(;this.i<r.length;){if(r.startsWith("$(",this.i)&&!r.startsWith("$((",this.i)){this.i+=2,this.skipCmdSub(s);continue}let o=r[this.i];if(o==="(")i++;else if(o===")"&&(i--,i===0)){if(r[this.i+1]===")"){this.i+=2;return}this.err("syntax error: missing `))'",s)}this.i++}this.err("unexpected EOF while looking for matching `))'",s)}parseProgram(){let t=this.parseList(new Set,!0),e=this.peek();return e.kind!=="eof"&&this.unexpected(e),this.pendingHeredocs.length&&this.readHeredocs(),t}isTerminator(t,e){return t.kind==="word"||t.kind==="op"?e.has(t.v):t.kind==="eof"}parseList(t,e=!1){let s=[];for(;;){this.skipNewlines();let r=this.peek();if(r.kind==="eof"||this.isTerminator(r,t))break;r.kind==="op"&&(r.v===";"||r.v==="&"||r.v===";;"||r.v===")"||r.v==="|"||r.v==="&&"||r.v==="||"||r.v===";&"||r.v===";;&"||r.v==="|&")&&this.unexpected(r);let i=this.parseAndOr(),o=";",a=this.peek();a.kind==="op"&&(a.v===";"||a.v==="&")?(this.next(),o=a.v):a.kind==="nl"||a.kind==="eof"||this.isTerminator(a,t)||this.unexpected(a),s.push({node:i,sep:o})}if(!s.length&&!e){let r=this.peek();this.unexpected(r)}return{type:"list",items:s}}parseAndOr(){let t=this.parsePipeline(),e=[];for(;;){let s=this.peek();if(s.kind==="op"&&(s.v==="&&"||s.v==="||"))this.next(),this.skipNewlines(),e.push({op:s.v,node:this.parsePipeline()});else break}return e.length?{type:"andor",first:t,rest:e}:t}parsePipeline(){let t=!1,e=this.peek(),s=e.pos;e.kind==="word"&&e.v==="time"&&(this.next(),e=this.peek()),e.kind==="word"&&e.v==="!"&&(this.next(),t=!0);let r=[this.parseCommand()],i=[];for(;;){let o=this.peek();if(o.kind==="op"&&(o.v==="|"||o.v==="|&"))this.next(),this.skipNewlines(),i.push(o.v==="|&"),r.push(this.parseCommand());else break}return r.length===1&&!t?r[0]:{type:"pipeline",cmds:r,bang:t,stderrToo:i,line:this.lineOf(s)}}expectWord(t){this.skipNewlines();let e=this.next();(e.kind!=="word"||e.v!==t)&&this.unexpected(e)}parseCommand(){let t=this.peek(),e=this.lineOf(t.pos),s;if(t.kind==="word")switch(t.v){case"if":this.next(),s=this.parseIf();break;case"while":case"until":this.next(),s=this.parseWhile(t.v==="until");break;case"for":this.next(),s=this.parseFor();break;case"select":this.err("`select' is not supported in this practice lab",t.pos);break;case"case":this.next(),s=this.parseCase();break;case"{":this.next();{let r=this.parseList(new Set(["}"]));this.expectWord("}"),s={type:"group",body:r}}break;case"[[":this.next(),s=this.parseCond();break;case"function":return this.next(),this.parseFunction(!0,e);case"then":case"elif":case"else":case"fi":case"do":case"done":case"esac":case"}":case"in":case"]]":this.unexpected(t);break;default:s=null}else if(t.kind==="op"&&t.v==="(")if(this.next(),this.s[this.i]==="("){let r=this.i-1;this.i++;let i=this.i;this.skipBalanced("((","))",r),s={type:"arith",expr:this.s.slice(i,this.i-2),line:e}}else{let r=this.parseList(new Set([")"])),i=this.next();(i.kind!=="op"||i.v!==")")&&this.unexpected(i),s={type:"subshell",body:r}}else(t.kind==="eof"||t.kind==="nl"||t.kind==="op"&&!Ct.has(t.v))&&this.unexpected(t);return s?(s.line=e,s.redirs=this.parseRedirs(),s):this.parseSimple(e)}parseRedirs(){let t=[];for(;;){let e=this.i;this.skipBlanks();let s=this.tryRedir();if(!s){this.i=e;break}t.push(s)}return t}tryRedir(){let t=this.s,e=null,s=/^(\d+)(?=[<>])/.exec(t.slice(this.i,this.i+4)),r=this.i;s&&(e=+s[1],this.i+=s[1].length);let i=null;for(let l of Nt)if(Ct.has(l)&&t.startsWith(l,this.i)){i=l;break}if(!i)return this.i=r,null;this.i+=i.length,this.skipBlanks();let o=this.i,a=this.peek();a.kind!=="word"&&this.unexpected(a),this.next();let c={fd:e,op:i,target:a.v};if(i==="<<"||i==="<<-"){let l=/['"\\]/.test(a.v),f=a.v.replace(/\\(.)/g,"$1").replace(/'([^']*)'/g,"$1").replace(/"([^"]*)"/g,"$1");c.heredoc={delim:f,quoted:l,strip:i==="<<-",body:""},this.pendingHeredocs.push(c.heredoc)}return c.pos=o,c}parseSimple(t){let e=[],s=[],r=[];for(;;){this.skipBlanks();let i=this.tryRedir();if(i){r.push(i);continue}let o=this.peek();if(o.kind!=="word"||s.length===0&&Ot.has(o.v)&&o.v!=="!"&&o.v!=="{"&&o.v!=="}"&&o.v!=="]]"&&o.v!=="in"&&o.v!=="time")break;this.next();let a=s.length===0?Tt.exec(o.v):null;if(a){let c={name:a[1],index:a[2]?a[2].slice(1,-1):null,append:a[3]==="+",value:o.v.slice(a[0].length)};c.value===""&&this.s[this.i]==="("&&!c.index&&(this.i++,c.array=this.readArrayLiteral(),delete c.value),e.push(c);continue}if(s.length===0&&/^[^\s$'"`=()<>|&;\\]+$/.test(o.v)&&!Ot.has(o.v)){let c=this.i;if(this.skipBlanks(),this.s[this.i]==="("&&(this.i++,this.skipBlanks(),this.s[this.i]===")"))return this.i++,this.parseFunctionBody(o.v,t);this.i=c}s.push(o.v)}return!s.length&&!e.length&&!r.length&&this.unexpected(this.peek()),{type:"simple",assigns:e,words:s,redirs:r,line:t}}readArrayLiteral(){let t=[];for(;;){if(this.skipNewlines(),this.s[this.i]===")")return this.i++,t;this.i>=this.s.length&&this.err("unexpected EOF while looking for matching `)'");let e=this.readWord();e||this.unexpected(this.peek()),t.push(e)}}parseFunction(t,e){let s=this.next();return s.kind!=="word"&&this.unexpected(s),this.skipBlanks(),this.s[this.i]==="("&&(this.i++,this.skipBlanks(),this.s[this.i]!==")"&&this.unexpected(this.peek()),this.i++),this.parseFunctionBody(s.v,e)}parseFunctionBody(t,e){this.skipNewlines();let s=this.peek();!(s.kind==="word"&&(s.v==="{"||s.v==="if"||s.v==="while"||s.v==="for"||s.v==="case"||s.v==="[["))&&!(s.kind==="op"&&s.v==="(")&&this.unexpected(s);let r=this.parseCommand();return{type:"func",name:t,body:r,line:e}}parseIf(){let t=[],e=this.parseList(new Set(["then"]));this.expectWord("then");let s=this.parseList(new Set(["elif","else","fi"]));t.push({cond:e,body:s});let r=null;for(;;){this.skipNewlines();let i=this.next();if(i.kind==="word"&&i.v==="elif"){e=this.parseList(new Set(["then"])),this.expectWord("then"),s=this.parseList(new Set(["elif","else","fi"])),t.push({cond:e,body:s});continue}if(i.kind==="word"&&i.v==="else"){r=this.parseList(new Set(["fi"])),this.expectWord("fi");break}if(i.kind==="word"&&i.v==="fi")break;this.unexpected(i)}return{type:"if",clauses:t,else:r}}parseWhile(t){let e=this.parseList(new Set(["do"]));this.expectWord("do");let s=this.parseList(new Set(["done"]));return this.expectWord("done"),{type:"while",until:t,cond:e,body:s}}parseFor(){if(this.skipBlanks(),this.s.startsWith("((",this.i)){let i=this.i;this.i+=2;let o=this.i;this.skipBalanced("((","))",i);let a=this.s.slice(o,this.i-2),c=pn(a,";");c.length!==3&&this.err("syntax error: `((' expects 3 expressions separated by ;",i),this.skipBlanks(),this.s[this.i]===";"&&this.i++,this.skipNewlines();let l=this.peek(),f;return l.kind==="word"&&l.v==="{"?(this.next(),f=this.parseList(new Set(["}"])),this.expectWord("}")):(this.expectWord("do"),f=this.parseList(new Set(["done"])),this.expectWord("done")),{type:"cfor",init:c[0],cond:c[1],step:c[2],body:f}}let t=this.next();(t.kind!=="word"||!/^[A-Za-z_]\w*$/.test(t.v))&&(t.kind==="word"&&this.err(`\`${t.v}': not a valid identifier`,t.pos),this.unexpected(t));let e=null;this.skipNewlines();let s=this.peek();if(s.kind==="word"&&s.v==="in")for(this.next(),e=[];;){let i=this.peek();if(i.kind==="word"){this.next(),e.push(i.v);continue}if(i.kind==="op"&&i.v===";"){this.next();break}if(i.kind==="nl")break;this.unexpected(i)}else s.kind==="op"&&s.v===";"&&this.next();this.expectWord("do");let r=this.parseList(new Set(["done"]));return this.expectWord("done"),{type:"for",var:t.v,words:e,body:r}}parseCase(){let t=this.next();t.kind!=="word"&&this.unexpected(t),this.expectWord("in");let e=[];for(;;){this.skipNewlines();let s=this.peek();if(s.kind==="word"&&s.v==="esac"){this.next();break}s.kind==="eof"&&this.unexpected(s),s.kind==="op"&&s.v==="("&&this.next();let r=[];for(;;){this.skipBlanks();let a=this.next();a.kind!=="word"&&this.unexpected(a),r.push(a.v);let c=this.next();if(!(c.kind==="op"&&c.v==="|")){if(c.kind==="op"&&c.v===")")break;this.unexpected(c)}}let i=this.parseList(new Set([";;",";&",";;&","esac"]),!0);this.skipNewlines(),s=this.peek();let o=";;";s.kind==="op"&&(s.v===";;"||s.v===";&"||s.v===";;&")?(this.next(),o=s.v):s.kind==="word"&&s.v==="esac"||this.unexpected(s),e.push({patterns:r,body:i,term:o})}return{type:"case",word:t.v,items:e}}parseCond(){let t=[],e=this.i;for(;;){if(this.skipBlanks(),this.s[this.i]===`
`){this.newline();continue}this.i>=this.s.length&&this.err("unexpected EOF while looking for `]]'",e);let d=this.s,g=null;for(let w of["&&","||","(",")","<",">"])if(d.startsWith(w,this.i)){g=w;break}if(g){t.push({op:g,pos:this.i}),this.i+=g.length;continue}let p=this.i,h=t[t.length-1],m=h&&h.w==="=~"?this.readRegexWord():this.readWord();if(m||this.unexpected(this.peek()),m==="]]")break;t.push({w:m,pos:p})}let s=0,r=()=>t[s],i=d=>this.err(`syntax error in conditional expression${d?`: unexpected token \`${d.op||d.w}'`:""}`,d?d.pos:this.i),o=new Set(["==","=","!=","=~","-eq","-ne","-lt","-le","-gt","-ge","-nt","-ot","-ef"]),a=new Set(["-e","-f","-d","-s","-r","-w","-x","-z","-n","-L","-h","-a","-v","-o","-p","-S","-b","-c","-g","-u","-k","-O","-G","-N","-t"]),c=()=>{let d=t[s++];if(d||i(null),d.op==="("){let p=f(),h=t[s++];return(!h||h.op!==")")&&i(h),p}if(d.w==="!")return{op:"!",a:c()};d.op&&i(d);let g=r();if(a.has(d.w)&&g&&g.w!==void 0&&!(t[s+1]&&(o.has(t[s+1].w)||t[s+1].op==="<"||t[s+1].op===">")))return s++,{op:d.w,a:g.w,un:!0};if(g&&(g.w!==void 0&&o.has(g.w)||g.op==="<"||g.op===">")){s++;let p=t[s++];return(!p||p.w===void 0)&&i(p||null),{op:g.w||g.op,a:d.w,b:p.w,bin:!0}}return{op:"-n",a:d.w,un:!0,implicit:!0}},l=()=>{let d=c();for(;r()&&r().op==="&&";)s++,d={op:"&&",a:d,b:c()};return d},f=()=>{let d=l();for(;r()&&r().op==="||";)s++,d={op:"||",a:d,b:l()};return d};t.length||this.err("syntax error near `]]'",e);let u=f();return s<t.length&&i(t[s]),{type:"cond",expr:u}}readRegexWord(){let t=this.s,e=this.i,s=0;for(;this.i<t.length;){let r=t[this.i];if(r==="\\"){this.i+=2;continue}if(r==="'"){let i=t.indexOf("'",this.i+1);this.i=i<0?t.length:i+1;continue}if(r==='"'){this.skipDq(e);continue}if(r==="$"&&t[this.i+1]!==")"&&t[this.i+1]!==void 0&&t[this.i+1]!==" "){this.skipDollar(e);continue}if(r==="(")s++;else if(r===")"){if(!s)break;s--}else if((r===" "||r==="	"||r===`
`)&&!s)break;this.i++}return t.slice(e,this.i)}};function pn(n,t){let e=[],s=0,r="";for(let i of n){if(i==="("&&s++,i===")"&&s--,i===t&&s===0){e.push(r),r="";continue}r+=i}return e.push(r),e}var J=class extends Error{constructor(t,e){super(t),this.token=e}},gn=["<<=",">>=","**="],mn=["++","--","**","<<",">>","<=",">=","==","!=","&&","||","+=","-=","*=","/=","%=","&=","^=","|="],wn="+-*/%<>=!~&^|?:,()[]";function yn(n){let t=[],e=0,s=r=>{r.pos=e,t.push(r)};for(;e<n.length;){let r=n[e];if(/\s/.test(r)){e++;continue}if(/[0-9]/.test(r)){let a=/^(0[xX][0-9a-fA-F]+|\d+#[0-9a-zA-Z@_]+|[0-9]+)/.exec(n.slice(e))[0],c;if(/^0[xX]/.test(a))c=parseInt(a,16);else if(a.includes("#")){let[l,f]=a.split("#");if(c=parseInt(f,+l),isNaN(c))throw new J(`value too great for base (error token is "${a}")`,a,a)}else if(a.length>1&&a[0]==="0"){if(/[89]/.test(a))throw new J(`value too great for base (error token is "${a}")`,a,a);c=parseInt(a,8)}else c=parseInt(a,10);if(/[A-Za-z_]/.test(n[e+a.length]||"")){let l=/^[\w]+/.exec(n.slice(e));throw new J(`value too great for base (error token is "${l[0]}")`,l[0],l[0])}s({t:"num",v:c,s:a}),e+=a.length;continue}if(/[A-Za-z_]/.test(r)){let o=/^[A-Za-z_]\w*/.exec(n.slice(e));s({t:"id",v:o[0]}),e+=o[0].length;continue}let i=gn.find(o=>n.startsWith(o,e))||mn.find(o=>n.startsWith(o,e))||(wn.includes(r)?r:null);if(!i)throw new J(`syntax error: invalid arithmetic operator (error token is "${n.slice(e)}")`,n.slice(e));s({t:"op",v:i}),e+=i.length}return t}var ot={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10,"**":11},kn=new Set(["=","+=","-=","*=","/=","%=","<<=",">>=","&=","^=","|=","**="]);function vn(n,t){let e=0,s=()=>n[e],r=p=>{let h=n[p];return h?t.slice(h.pos):""},i=()=>{let p=e<n.length?r(e):r(e-1);throw new J(`syntax error: operand expected (error token is "${p}")`,p)},o=p=>{let h=n[e];if(!h||h.v!==p){let m=r(e);throw new J(`syntax error in expression (error token is "${m}")`,m)}e++},a=()=>{let p=c();for(;s()&&s().v===",";)e++,p={k:",",a:p,b:c()};return p},c=()=>{let p=e,h=s();if(h&&h.t==="id"){e++;let m=null;s()&&s().v==="["&&(e++,m=a(),o("]"));let w=s();if(w&&w.t==="op"&&kn.has(w.v))return e++,{k:"as",op:w.v,name:h.v,idx:m,val:c()};e=p}return l()},l=()=>{let p=f(1);if(s()&&s().v==="?"){e++;let h=a();o(":");let m=l();return{k:"?",c:p,a:h,b:m}}return p},f=p=>{let h=u();for(;;){let m=s();if(!m||m.t!=="op"||!(m.v in ot)||ot[m.v]<p)break;let w=ot[m.v];e++;let v=m.v==="**"?f(w):f(w+1);h={k:"b",op:m.v,a:h,b:v}}return h},u=()=>{let p=s();if(p||i(),p.t==="op"&&(p.v==="++"||p.v==="--")){e++;let h=s();(!h||h.t!=="id")&&i(),e++;let m=null;return s()&&s().v==="["&&(e++,m=a(),o("]")),{k:"pre",op:p.v,name:h.v,idx:m}}return p.t==="op"&&(p.v==="-"||p.v==="+"||p.v==="!"||p.v==="~")?(e++,{k:"u",op:p.v,a:u()}):d()},d=()=>{let p=n[e++];if(p||(e--,i()),p.t==="num")return{k:"n",v:p.v};if(p.t==="id"){let h=null;s()&&s().v==="["&&(e++,h=a(),o("]"));let m=s();return m&&(m.v==="++"||m.v==="--")?(e++,{k:"post",op:m.v,name:p.v,idx:h}):{k:"v",name:p.v,idx:h}}if(p.v==="("){let h=a();return o(")"),h}e--,i()};if(!n.length)return{k:"n",v:0};let g=a();if(e<n.length){let p=r(e);throw new J(`syntax error in expression (error token is "${p}")`,p)}return g}var Oe=n=>(n=Math.trunc(n),Object.is(n,-0)?0:n);function at(n,t,e=0){if(e>64)throw new J("expression recursion level exceeded",n);let s=vn(yn(String(n)),String(n)),r=(o,a)=>{let c=t.get(o,a);if(c==null||c===""){if(t.nounset)throw new J(`${o}: unbound variable`,o);return 0}let l=String(c).trim();return/^-?\d+$/.test(l)?parseInt(l,10):at(l,t,e+1)},i=o=>{switch(o.k){case"n":return o.v;case"v":return r(o.name,o.idx?i(o.idx):null);case",":return i(o.a),i(o.b);case"?":return i(o.c)?i(o.a):i(o.b);case"u":{let a=i(o.a);return o.op==="-"?Oe(-a):o.op==="+"?a:o.op==="!"?a?0:1:~a}case"pre":case"post":{let a=o.idx?i(o.idx):null,c=r(o.name,a),l=o.op==="++"?c+1:c-1;return t.set(o.name,a,String(l)),o.k==="pre"?l:c}case"as":{let a=o.idx?i(o.idx):null,c=i(o.val);return o.op!=="="&&(c=Rt(o.op.slice(0,-1),r(o.name,a),c)),t.set(o.name,a,String(c)),c}case"b":return o.op==="&&"?i(o.a)&&i(o.b)?1:0:o.op==="||"?i(o.a)||i(o.b)?1:0:Rt(o.op,i(o.a),i(o.b))}return 0};return i(s)}function Rt(n,t,e){switch(n){case"+":return Oe(t+e);case"-":return Oe(t-e);case"*":return Oe(t*e);case"/":if(e===0)throw new J('division by 0 (error token is "'+e+'")',String(e));return Oe(t/e);case"%":if(e===0)throw new J('division by 0 (error token is "'+e+'")',String(e));return Oe(t%e);case"**":if(e<0)throw new J('exponent less than 0 (error token is "'+e+'")',String(e));return Oe(Math.pow(t,e));case"<<":return Number(BigInt.asIntN(64,BigInt(t)<<BigInt(e)));case">>":return Number(BigInt.asIntN(64,BigInt(t)>>BigInt(e)));case"<":return t<e?1:0;case">":return t>e?1:0;case"<=":return t<=e?1:0;case">=":return t>=e?1:0;case"==":return t===e?1:0;case"!=":return t!==e?1:0;case"&":return Number(BigInt.asIntN(64,BigInt(t)&BigInt(e)));case"|":return Number(BigInt.asIntN(64,BigInt(t)|BigInt(e)));case"^":return Number(BigInt.asIntN(64,BigInt(t)^BigInt(e)))}return 0}var Ft={alpha:"A-Za-z",digit:"0-9",alnum:"A-Za-z0-9",upper:"A-Z",lower:"a-z",space:" \\t\\n\\r\\f\\v",blank:" \\t",punct:"!-\\/:-@\\[-`{-~",xdigit:"0-9A-Fa-f",cntrl:"\\x00-\\x1f\\x7f",print:" -~",graph:"!-~",word:"A-Za-z0-9_"};function ct(n,t){let e=t+1,s="[",r=!1;(n[e]==="^"||n[e]==="!")&&(r=!0,e++),r&&(s+="^");let i=!0;for(;e<n.length;){let o=n[e];if(o==="]"&&!i)return[s+"]",e+1];if(i=!1,o==="["&&n[e+1]===":"){let a=n.indexOf(":]",e+2);if(a>0){let c=n.slice(e+2,a);if(!(c in Ft))throw new Error("invalid character class");s+=Ft[c],e=a+2;continue}}if(o==="["&&(n[e+1]==="="||n[e+1]===".")){let a=n[e+1]+"]",c=n.indexOf(a,e+2);if(c>0){s+=$n(n.slice(e+2,c)),e=c+2;continue}}if(o==="\\"){s+="\\\\",e++;continue}if(o==="]"||o==="["||o==="^"){s+="\\"+o,e++;continue}s+=o,e++}return null}var $n=n=>n.replace(/[\]\\^\-[]/g,"\\$&"),ve=n=>n.replace(/[.*+?^${}()|[\]\\\/]/g,"\\$&");function lt(n,t){let e="",s=0,r=n.length,i=!0;for(;s<r;){let o=n[s];if(o==="["){let a=ct(n,s);if(!a)throw new Error("Unmatched [, [^, [:, [., or [=");e+=a[0],s=a[1],i=!1;continue}if(o==="\\"){let a=n[s+1];if(a===void 0)throw new Error("Trailing backslash");if(s+=2,!t&&"(){}|+?".includes(a)){e+=a,i=a==="("||a==="|";continue}if(a==="<"||a===">"||a==="b"){e+="\\b";continue}if(a==="B"){e+="\\B";continue}if("wWsSd".includes(a)){e+="\\"+a,i=!1;continue}if(/[1-9]/.test(a)){e+="\\"+a,i=!1;continue}if(a==="n"){e+="\\n";continue}if(a==="t"){e+="\\t";continue}e+=ve(a),i=!1;continue}if(t){if(o==="{"){let a=/^\{(\d*)(,(\d*))?\}/.exec(n.slice(s));if(a&&!i&&(a[1]!==""||a[3])){e+=a[0].replace("{,","{0,"),s+=a[0].length;continue}e+="\\{",s++;continue}if(o==="}"){e+="\\}",s++;continue}if((o==="*"||o==="+"||o==="?")&&i){e+="\\"+o,s++;continue}if(o==="/"){e+="\\/",s++;continue}e+=o,i=o==="("||o==="|",o==="^"&&(i=!0),s++;continue}if(o==="*"){e+=i?"\\*":"*",s++,i=!1;continue}if(o==="^"){e+=i?"^":"\\^",s++;continue}if(o==="$"){e+=s===r-1||n.startsWith("\\)",s+1)||n.startsWith("\\|",s+1)?"$":"\\$",s++,i=!1;continue}if("+?(){}|/".includes(o)){e+="\\"+o,s++,i=!1;continue}e+=o,s++,i=!1}return e}function $e(n,{ere:t=!1,icase:e=!1,global:s=!1,multiline:r=!1}={}){let i=lt(n,t);try{return new RegExp(i,(s?"g":"")+(e?"i":"")+(r?"m":""))}catch{throw new Error("Invalid regular expression")}}function bn(n,t){let e=0,s=t+1,r="",i=[];for(;s<n.length;s++){let o=n[s];if(o==="\\"){r+=o+(n[s+1]||""),s++;continue}if(o==="("){if(e++===0)continue}else if(o===")"){if(--e===0)return i.push(r),[i,s+1]}else if(o==="|"&&e===1){i.push(r),r="";continue}r+=o}return null}function fe(n,{dotSpecial:t=!1}={}){let e="",s=0;for(;s<n.length;){let r=n[s];if("?*+@!".includes(r)&&n[s+1]==="("){let i=bn(n,s);if(i){let o="(?:"+i[0].map(c=>fe(c)).join("|")+")",a=fe(n.slice(i[1]));if(r==="!")return e+"(?:(?!"+o+a+"$)[\\s\\S]*?)"+a;e+=o+{"?":"?","*":"*","+":"+","@":""}[r],s=i[1];continue}}if(r==="\\"&&s+1<n.length){e+=ve(n[s+1]),s+=2;continue}if(r==="*"){e+="[\\s\\S]*",s++;continue}if(r==="?"){e+="[\\s\\S]",s++;continue}if(r==="["){let i=ct(n,s);if(i){e+=i[0],s=i[1];continue}e+="\\[",s++;continue}e+=ve(r),s++}return e}function Ue(n,t=""){return new RegExp("^"+fe(n)+"$",t)}function ft(n){for(let t=0;t<n.length;t++){let e=n[t];if(e==="\\"){t++;continue}if(e==="*"||e==="?"||(e==="+"||e==="@"||e==="!")&&n[t+1]==="("||e==="["&&ct(n,t))return!0}return!1}function jt(n){return n.replace(/\\([\s\S])/g,"$1")}var _="/home/student",U="student",Dt=Date.UTC(2026,8,29,4,30,0),j=class extends Error{constructor(t,e){super(t),this.code=t,this.path=e}},P={ENOENT:"No such file or directory",ENOTDIR:"Not a directory",EISDIR:"Is a directory",EEXIST:"File exists",ENOTEMPTY:"Directory not empty",EACCES:"Permission denied",EFBIG:"File too large",ENOSPC:"No space left on device",EINVAL:"Invalid argument",ELOOP:"Too many levels of symbolic links",EPERM:"Operation not permitted"},ut=class n{constructor(){this.clock=0,this.count=0,this.umask=18,this.ino=1e3,this.root=this._mk("d","root",493)}_mk(t,e,s){this.count++;let r={t,owner:e,mode:s,mt:this.clock,ino:++this.ino};return t==="d"?r.c=new Map:t==="l"?r.target="":r.data="",r}tick(){return++this.clock}timeOf(t){return new Date(Dt+t.mt*6e4)}now(){return this.clock}norm(t,e){if(e==="")throw new j("ENOENT",e);let s=(e.startsWith("/")?e:t+"/"+e).split("/"),r=[];for(let i of s)!i||i==="."||(i===".."?r.pop():r.push(i));return r}str(t){return"/"+t.join("/")}abs(t,e){return this.str(this.norm(t,e))}walk(t,e,s,r=0){let i=this.root,o=[];for(let a=0;a<t.length;a++){let c=t[a];if(i.t!=="d")throw new j("ENOTDIR",s);if(!this.can(i,1))throw new j("EACCES",s);let l=i.c.get(c);if(!l)throw new j("ENOENT",s);if(l.t==="l"&&(a<t.length-1||e)){if(r>30)throw new j("ELOOP",s);let f=this.norm(this.str(o),l.target||".");l=this.walk(f,!0,s,r+1),o.length=0,o.push(...f)}else o.push(c);i=l}return i}get(t,e,s){let r=this.walk(this.norm(t,e),!s||e.endsWith("/"),e);if(e.endsWith("/")&&r.t!=="d")throw new j("ENOTDIR",e);return r}lget(t,e){return this.get(t,e,!0)}tryGet(t,e){try{return this.get(t,e)}catch{return null}}tryLget(t,e){try{return this.get(t,e,!0)}catch{return null}}real(t,e,s=0){let r=this.norm(t,e),i=[],o=this.root;for(let a=0;a<r.length;a++){let c=o.t==="d"?o.c.get(r[a]):null;if(!c)return i.push(...r.slice(a)),this.str(i);if(c.t==="l"){if(s>30)throw new j("ELOOP",e);let l=this.real(this.str(i),c.target,s+1);i.length=0,i.push(...this.norm("/",l)),o=this.tryGet("/",l)||{t:"x"};continue}i.push(r[a]),o=c}return this.str(i)}parentOf(t,e){let s=this.norm(t,e);if(!s.length)throw new j("EEXIST",e);let r=s.pop(),i=this.walk(s,!0,e);if(i.t!=="d")throw new j("ENOTDIR",e);return[i,r]}can(t,e){return((t.owner===U?t.mode>>6&7:t.mode&7)&e)!==0}readFile(t,e){let s=this.get(t,e);if(s.t==="d")throw new j("EISDIR",e);if(!this.can(s,4))throw new j("EACCES",e);return s.data}openWrite(t,e,s){let[r,i]=this.parentOf(t,e),o=r.c.get(i);if(o&&o.t==="l"){let a=this.real(t,e);if(a===this.abs(t,e))throw new j("ELOOP",e);return this.openWrite("/",a,s)}if(o){if(o.t==="d")throw new j("EISDIR",e);if(!this.can(o,2))throw new j("EACCES",e);return s||(o.data=""),o.mt=this.tick(),o}if(!this.can(r,2)||!this.can(r,1))throw new j("EACCES",e);if(this.count>4e3)throw new j("ENOSPC",e);return o=this._mk("f",U,438&~this.umask),o.mt=this.tick(),r.c.set(i,o),r.mt=o.mt,o}append(t,e){if(t.data.length+e.length>1e6)throw new j("EFBIG","");t.data+=e}writeFile(t,e,s,r){let i=this.openWrite(t,e,r);return this.append(i,s),i}mkdir(t,e,s=U){let[r,i]=this.parentOf(t,e);if(r.c.has(i))throw new j("EEXIST",e);if(!this.can(r,2))throw new j("EACCES",e);if(this.count>4e3)throw new j("ENOSPC",e);let o=this._mk("d",s,511&~this.umask);return o.mt=this.tick(),r.c.set(i,o),r.mt=o.mt,o}unlink(t,e){let[s,r]=this.parentOf(t,e),i=s.c.get(r);if(!i)throw new j("ENOENT",e);if(!this.can(s,2))throw new j("EACCES",e);return s.c.delete(r),s.mt=this.tick(),i.nlink>1?i.nlink--:this.count-=this.size(i),i}link(t,e,s){let r=this.get(t,e);if(r.t==="d")throw new j("EPERM",e);let[i,o]=this.parentOf(t,s);if(i.c.has(o))throw new j("EEXIST",s);if(!this.can(i,2))throw new j("EACCES",s);return i.c.set(o,r),r.nlink=(r.nlink||1)+1,i.mt=this.tick(),r}symlink(t,e,s){let[r,i]=this.parentOf(e,s);if(r.c.has(i))throw new j("EEXIST",s);if(!this.can(r,2))throw new j("EACCES",s);if(this.count>4e3)throw new j("ENOSPC",s);let o=this._mk("l",U,511);return o.target=t,o.data=t,o.mt=this.tick(),r.c.set(i,o),r.mt=o.mt,this.count++,o}size(t){if(t.t!=="d")return 1;let e=1;for(let s of t.c.values())e+=this.size(s);return e}clone(t,e){let s={t:t.t,owner:U,mode:t.t==="l"||e?t.mode:t.mode&~this.umask,mt:e?t.mt:this.tick(),ino:++this.ino};if(t.t==="d"){s.c=new Map;for(let[r,i]of t.c)s.c.set(r,this.clone(i,e))}else t.t==="l"?(s.target=t.target,s.data=t.target):s.data=t.data;if(this.count+=this.size(s),this.count>4e3)throw new j("ENOSPC","");return s}isAncestor(t,e){return t===e}list(t){return[...t.c.keys()]}snapshot(){let t=new Map,e=(s,r)=>{if(t.set(r||"/",s.t==="d"?{t:"d",mode:s.mode}:s.t==="l"?{t:"l",mode:511,data:s.target,real:(()=>{try{return this.real(r.slice(0,r.lastIndexOf("/"))||"/",s.target)}catch{return s.target}})()}:{t:"f",mode:s.mode,data:s.data,nl:s.nlink||1}),s.t==="d")for(let[i,o]of s.c)e(o,r+"/"+i)};return e(this.root,""),t}deepCopy(){let t=new n,e=new Map,s=r=>{if(e.has(r))return e.get(r);let i={...r};if(e.set(r,i),r.t==="d"){i.c=new Map;for(let[o,a]of r.c)i.c.set(o,s(a))}return i};return t.root=s(this.root),t.clock=this.clock,t.count=this.count,t.umask=this.umask,t.ino=this.ino,t}},Sn={"/etc/passwd":`root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
sync:x:4:65534:sync:/bin:/bin/sync
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
syslog:x:104:110::/home/syslog:/usr/sbin/nologin
mysql:x:112:117:MySQL Server,,,:/nonexistent:/bin/false
student:x:1000:1000:Saarthi Student,,,:/home/student:/bin/bash
hadoop:x:1001:1001:Hadoop User,,,:/home/hadoop:/bin/bash
`,"/etc/group":`root:x:0:
adm:x:4:syslog,student
sudo:x:27:student
www-data:x:33:
student:x:1000:
hadoop:x:1001:
`,"/etc/hostname":`saarthi
`,"/etc/hosts":`127.0.0.1	localhost
127.0.1.1	saarthi
`,"/etc/os-release":`PRETTY_NAME="Ubuntu 24.04 LTS"
NAME="Ubuntu"
VERSION_ID="24.04"
VERSION="24.04 LTS (Noble Numbat)"
ID=ubuntu
`,"/etc/shells":`/bin/sh
/bin/bash
/usr/bin/bash
`};function He(n){let t={cwd:_,files:[],dirs:[]};n=String(n||"");let e=n.trim();if(!e)return t;if(e[0]==="{"){let o;try{o=JSON.parse(e)}catch(a){throw new Error("File system JSON is invalid: "+a.message)}o.cwd&&(t.cwd=String(o.cwd));for(let a of o.dirs||[])t.dirs.push(String(a));for(let[a,c]of Object.entries(o.files||{}))c&&typeof c=="object"?t.files.push({path:a,content:String(c.content??""),mode:c.mode?parseInt(String(c.mode),8):null}):t.files.push({path:a,content:String(c??""),mode:null});return t}let s=n.replace(/\r/g,"").split(`
`),r=null,i=()=>{if(r){for(;r.lines.length&&r.lines[r.lines.length-1]==="";)r.lines.pop();t.files.push({path:r.path,content:r.lines.length?r.lines.join(`
`)+`
`:"",mode:r.mode}),r=null}};for(let o of s){let a=/^===\s+(.+?)\s*$/.exec(o);if(a){i();let c=a[1],l=null,f=null,u=/\s+@(\d{4})-(\d\d)-(\d\d)(?:[ T](\d\d):(\d\d))?$/.exec(c);u&&(f=Math.round((Date.UTC(+u[1],+u[2]-1,+u[3],+(u[4]||0),+(u[5]||0))-330*6e4-Dt)/6e4),c=c.slice(0,u.index));let d=/\s*\((\d{3,4})\)$/.exec(c);d&&(l=parseInt(d[1],8),c=c.slice(0,d.index));let g=/^(.+?)\s+->\s+(.+)$/.exec(c);if(g){(t.links=t.links||[]).push({path:g[1],target:g[2]});continue}f!==null&&(t.times=t.times||[]).push({path:c.replace(/\/+$/,""),time:f}),c.endsWith("/")?(t.dirs.push(c.replace(/\/+$/,"")),l!=null&&(t.dirModes=t.dirModes||[]).push({path:c.replace(/\/+$/,""),mode:l})):r={path:c,lines:[],mode:l};continue}if(!r){let c=/^@cwd\s+(\S+)/.exec(o);c&&(t.cwd=c[1]);continue}r.lines.push(o)}return i(),t}function ze(n,t,e){let s=n.norm("/",t),r=n.root;for(let i of s){let o=r.c.get(i);if(o||(o=n._mk("d",e,493),r.c.set(i,o)),o.t!=="d")throw new Error("Spec: "+t+" is a file, not a directory");r=o}return r}function Ye(n){let t=new ut;for(let l of["/bin","/usr/bin","/usr/local/bin","/usr/share","/etc","/var/log","/opt","/dev","/root",_])ze(t,l,"root");t.get("/","/root").mode=448;let e=t.get("/",_);e.owner=U;let s=ze(t,"/tmp","root");s.mode=1023;for(let[l,f]of Object.entries(Sn)){let u=t._mk("f","root",420);u.data=f,t.get("/","/etc").c.set(l.slice(5),u)}let r=_,i=[],o=[];for(let l of Array.isArray(n)?n:[n]){let f=typeof l=="string"||!l?He(l):l;f.cwd&&(r=t.abs(_,f.cwd));for(let u of f.dirs)ze(t,t.abs(_,u),U);for(let u of f.files){let d=t.norm(_,u.path),g=d.pop(),p=ze(t,"/"+d.join("/"),U),h=p.c.get(g);(!h||h.t!=="f")&&(h=t._mk("f",U,420),p.c.set(g,h)),h.data=u.content,u.mode!=null&&(h.mode=u.mode)}for(let u of f.dirModes||[]){let d=t.tryLget(_,u.path);d&&(d.mode=u.mode)}for(let u of f.links||[]){let d=t.norm(_,u.path),g=d.pop(),p=ze(t,"/"+d.join("/"),U),h=t._mk("l",U,511);h.target=u.target,h.data=u.target,p.c.set(g,h)}i.push(...f.times||[]),ze(t,r,U)}let a=-2e3,c=l=>{if(l.mt=a++,l.t==="d")for(let f of l.c.values())c(f)};c(t.root);for(let l of i){let f=t.tryLget(_,l.path);f&&(f.mt=l.time)}return t.clock=0,{fs:t,cwd:r}}function se(n,{printf:t=!1,echo:e=!1}={}){let s="",r=0;for(;r<n.length;){let i=n[r];if(i!=="\\"||r===n.length-1){s+=i,r++;continue}let o=n[r+1];switch(r+=2,o){case"n":s+=`
`;break;case"t":s+="	";break;case"r":s+="\r";break;case"a":s+="\x07";break;case"b":s+="\b";break;case"f":s+="\f";break;case"v":s+="\v";break;case"e":case"E":s+="\x1B";break;case"\\":s+="\\";break;case'"':s+=t?'"':'\\"';break;case"'":s+=t?"'":"\\'";break;case"c":return[s,!0];case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":{if(e&&o!=="0"){s+="\\"+o;break}let a=e?r:r-1,c="";for(;a<n.length&&c.length<3&&/[0-7]/.test(n[a]);)c+=n[a++];s+=String.fromCharCode(parseInt(c||"0",8)&255),r=a;break}case"x":{let a=/^[0-9a-fA-F]{1,2}/.exec(n.slice(r));a?(s+=String.fromCharCode(parseInt(a[0],16)),r+=a[0].length):s+="\\x";break}case"u":case"U":{let a=new RegExp("^[0-9a-fA-F]{1,"+(o==="u"?4:8)+"}").exec(n.slice(r));a?(s+=String.fromCodePoint(parseInt(a[0],16)),r+=a[0].length):s+="\\"+o;break}default:s+="\\"+o}}return[s,!1]}function Xe(n,t){if(n=String(n??"").trim(),n==="")return 0;if(/^['"]/.test(n))return n.length>1?n.codePointAt(1):0;let e;if(e=/^([+-]?)0[xX]([0-9a-fA-F]+)$/.exec(n))return(e[1]==="-"?-1:1)*parseInt(e[2],16);if(e=/^([+-]?)0([0-7]+)$/.exec(n))return(e[1]==="-"?-1:1)*parseInt(e[2],8);if(/^[+-]?\d+$/.test(n))return parseInt(n,10);if(/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(n))return parseFloat(n);t&&t(n);let s=/^[+-]?\d+/.exec(n);return s?parseInt(s[0],10):0}function Be(n,t,e,s){if(t==null||n.length>=t)return n;if(e)return n+" ".repeat(t-n.length);if(s){let r=/^[+\- ]/.test(n)?n[0]:"",i=/^[+\- ]?0[xX]/.test(n)?n.slice(r.length,r.length+2):"",o=n.slice(r.length+i.length);return r+i+"0".repeat(t-n.length)+o}return" ".repeat(t-n.length)+n}function Je(n,t,e){if(!isFinite(n))return isNaN(n)?"nan":n<0?"-inf":"inf";if(t===0&&(t=1),n===0)return e?0 .toFixed(t-1):"0";let s=Math.floor(Math.log10(Math.abs(n))),r,i=Number(n.toExponential(t-1).split("e")[1]);if(i<-4||i>=t){r=n.toExponential(t-1);let[o,a]=r.split("e");!e&&o.includes(".")&&(o=o.replace(/0+$/,"").replace(/\.$/,""));let c=Number(a);r=o+"e"+(c<0?"-":"+")+String(Math.abs(c)).padStart(2,"0")}else r=n.toFixed(Math.max(0,t-1-i)),!e&&r.includes(".")&&(r=r.replace(/0+$/,"").replace(/\.$/,""));return r}function xn(n,t,e){if(!isFinite(n))return isNaN(n)?"nan":n<0?"-inf":"inf";let[s,r]=n.toExponential(t).split("e"),i=Number(r),o=s+"e"+(i<0?"-":"+")+String(Math.abs(i)).padStart(2,"0");return e?o.toUpperCase():o}function En(n,t){return isFinite(n)?Math.abs(n)>=1e21?BigInt(Math.round(n)).toString()+(t?"."+"0".repeat(t):""):n.toFixed(t):isNaN(n)?"nan":n<0?"-inf":"inf"}function pe(n,t,e){let{flags:s,conv:r}=n,i=n.width,o=n.prec,a=s.includes("-"),c=s.includes("0")&&!a,l=s.includes("+"),f=s.includes(" "),u=s.includes("#"),d=(g,p)=>g<0||Object.is(g,-0)?p:(l?"+":f?" ":"")+p;switch(r){case"s":case"b":case"q":{let g=String(t??"");return r==="b"&&(g=se(g,{printf:!0,echo:!0})[0]),r==="q"&&(g=/^[\w@%+=:,./-]+$/.test(g)?g:g===""?"''":g.replace(/[^\w@%+=:,./-]/g,"\\$&")),o!=null&&(g=g.slice(0,o)),Be(g,i,a,!1)}case"c":{let g=e&&e.awk&&typeof t=="number"?String.fromCharCode(t):String(t??"").charAt(0);return Be(g,i,a,!1)}case"d":case"i":case"u":{let g=e.num(t);g=Math.trunc(g);let p=String(Math.abs(g));return o!=null&&(p=p.padStart(o,"0")),o===0&&g===0&&(p=""),Be(d(g,(g<0?"-":"")+p),i,a,c&&o==null)}case"o":case"x":case"X":{let g=Math.trunc(e.num(t));g<0&&(g=Number(BigInt.asUintN(64,BigInt(g))));let p=g.toString(r==="o"?8:16);return r==="X"&&(p=p.toUpperCase()),o!=null&&(p=p.padStart(o,"0")),u&&g!==0&&(p=(r==="o"?"0":r==="x"?"0x":"0X")+p),Be(p,i,a,c&&o==null)}case"f":case"F":case"e":case"E":case"g":case"G":{let g=e.num(t),p=o??6,h=r==="f"||r==="F"?En(Math.abs(g),p):r==="e"||r==="E"?xn(Math.abs(g),p,r==="E"):Je(Math.abs(g),p,u);return r==="G"&&(h=h.toUpperCase()),Be(d(g,(g<0||Object.is(g,-0)?"-":"")+h),i,a,c&&isFinite(g))}}return""}function Ne(n){let t=[],e=0,s="";for(;e<n.length;){let r=n[e];if(r!=="%"){s+=r,e++;continue}if(n[e+1]==="%"){s+="%",e+=2;continue}let i=/^%([-+ #0']*)(\*|\d+)?(?:\.(\*|\d*))?(hh|h|ll|l|L|q|j|z|t)?([diouxXfFeEgGcsbq])/.exec(n.slice(e));if(!i){t.push(s),s="",t.push({bad:n.slice(e,e+2)}),e+=2;continue}s&&(t.push(s),s=""),t.push({flags:i[1].replace(/'/g,""),width:i[2],prec:i[3],conv:i[5]}),e+=i[0].length}return s&&t.push(s),t}var H=class{constructor(t){this.s=t}},K={uninit:!0},B=class extends Error{},Ke=class{},Qe=class{},Le=class{constructor(t){this.code=t}},Ge=class{constructor(t){this.v=t}},be=class{},Se=class{},Mn=new Set(["BEGIN","END","function","func","if","else","while","for","do","break","continue","next","nextfile","exit","return","delete","in","getline","print","printf"]),In=new Set(["length","substr","index","split","sub","gsub","match","sprintf","sin","cos","atan2","exp","log","sqrt","int","rand","srand","tolower","toupper","system","close","fflush","gensub","systime","strftime","asort","asorti","substr"]),An=["**=","&&","||","++","--","+=","-=","*=","/=","%=","^=","==","<=",">=","!=","!~",">>","**","{","}","(",")","[","]",";",",","+","-","*","/","%","^","!",">","<","|","?",":","~","$","="];function On(n){let t=[],e=0,s=1,r=()=>{for(let i=t.length-1;i>=0;i--){let o=t[i];return o.t==="nl"?!0:o.t==="num"||o.t==="str"||o.t==="ere"||o.t==="name"||o.t==="builtin"||o.t==="funcname"?!1:o.t==="op"?!(o.v===")"||o.v==="]"||o.v==="$"||o.v==="++"||o.v==="--"):!0}return!0};for(;e<n.length;){let i=n[e];if(i==="\\"&&n[e+1]===`
`){e+=2,s++;continue}if(i==="\\"&&n[e+1]==="\r"&&n[e+2]===`
`){e+=3,s++;continue}if(i===" "||i==="	"||i==="\r"){e++;continue}if(i==="#"){for(;e<n.length&&n[e]!==`
`;)e++;continue}if(i===`
`){t.push({t:"nl",line:s}),e++,s++;continue}if(i==='"'){let c=e+1,l="";for(;c<n.length&&n[c]!=='"';){if(n[c]===`
`)throw new B(`syntax error: unterminated string at line ${s}`);if(n[c]==="\\"&&c+1<n.length){let f=n[c+1],u={n:`
`,t:"	",r:"\r","\\":"\\",'"':'"',"/":"/",a:"\x07",b:"\b",f:"\f",v:"\v"};if(f in u){l+=u[f],c+=2;continue}if(/[0-7]/.test(f)){let d="";for(c++;d.length<3&&/[0-7]/.test(n[c]);)d+=n[c++];l+=String.fromCharCode(parseInt(d,8));continue}if(f===`
`){c+=2;continue}l+="\\"+f,c+=2;continue}l+=n[c++]}if(c>=n.length)throw new B(`syntax error: unterminated string at line ${s}`);t.push({t:"str",v:l,line:s}),e=c+1;continue}if(i==="/"&&r()){let c=e+1,l="",f=!1;for(;c<n.length&&(n[c]!=="/"||f);){if(n[c]===`
`)throw new B(`syntax error: unterminated regexp at line ${s}`);if(n[c]==="\\"&&c+1<n.length){l+=n[c+1]==="/"?"/":n[c]+n[c+1],c+=2;continue}if(n[c]==="["&&!f){f=!0,l+=n[c++],n[c]==="^"&&(l+=n[c++]),n[c]==="]"&&(l+=n[c++]);continue}if(n[c]==="["&&f&&n[c+1]===":"){let u=n.indexOf(":]",c);if(u>0){l+=n.slice(c,u+2),c=u+2;continue}}n[c]==="]"&&f&&(f=!1),l+=n[c++]}if(c>=n.length)throw new B(`syntax error: unterminated regexp at line ${s}`);t.push({t:"ere",v:l,line:s}),e=c+1;continue}let o;if(o=/^(0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)/.exec(n.slice(e))){t.push({t:"num",v:/^0[xX]/.test(o[0])?parseInt(o[0],16):parseFloat(o[0]),line:s}),e+=o[0].length;continue}if(o=/^[A-Za-z_]\w*/.exec(n.slice(e))){let c=o[0];e+=c.length,Mn.has(c)?t.push({t:"kw",v:c==="func"?"function":c,line:s}):In.has(c)?t.push({t:"builtin",v:c,line:s}):n[e]==="("?t.push({t:"funcname",v:c,line:s}):t.push({t:"name",v:c,line:s});continue}let a=An.find(c=>n.startsWith(c,e));if(!a)throw new B(`syntax error at source line ${s}: invalid char '${i}'`);t.push({t:"op",v:a==="**"?"^":a==="**="?"^=":a,line:s}),e+=a.length}return t.push({t:"eof",line:s}),t}function Nn(n){let t=On(n),e=0,s=(k=0)=>t[e+k],r=(k,C)=>{let F=t[e];return F.t===k&&(C===void 0||F.v===C)},i=k=>r("op",k),o=(k=t[e])=>{let C=k.t==="eof"?"end of file":k.t==="nl"?"newline":k.t==="str"?`"${k.v}"`:String(k.v);throw new B(`syntax error at source line ${k.line}: unexpected ${C}`)},a=k=>{i(k)||o(),e++},c=()=>{for(;r("nl");)e++},l=()=>{for(;r("nl")||i(";");)e++},f=[],u={},d=()=>{for(l();!r("eof");){if(r("kw","function")){e++;let k=t[e++];k.t!=="name"&&k.t!=="funcname"&&o(k),a("(");let C=[];for(;!i(")");){c();let F=t[e++];F.t!=="name"&&o(F),C.push(F.v),c(),i(",")?e++:i(")")||o()}e++,c(),u[k.v]={params:C,body:g()}}else if(r("kw","BEGIN"))e++,c(),f.push({kind:"BEGIN",body:g()});else if(r("kw","END"))e++,c(),f.push({kind:"END",body:g()});else{let k=null,C=null;i("{")||(k=S(),i(",")&&(e++,c(),C=S()));let F=i("{")?g():null;f.push({kind:"main",pat:k,pat2:C,body:F,inRange:!1})}l()}},g=()=>{a("{");let k=[];for(l();!i("}");)r("eof")&&o(),k.push(m()),l();return e++,{s:"block",stmts:k}},p=()=>{if(i(";")||r("nl")){e++;return}i("}")||r("eof")||o()},h=()=>(c(),i(";")?(e++,{s:"block",stmts:[]}):m()),m=()=>{let k=t[e];if(i("{"))return g();if(k.t==="kw")switch(k.v){case"if":{e++,a("(");let F=S();a(")");let D=h(),L=e;if(l(),r("kw","else")){e++;let ae=h();return{s:"if",c:F,a:D,b:ae}}return e=L,{s:"if",c:F,a:D,b:null}}case"while":{e++,a("(");let F=S();return a(")"),i(";")?(e++,{s:"while",c:F,body:{s:"block",stmts:[]}}):{s:"while",c:F,body:h()}}case"do":{e++;let F=h();l(),r("kw","while")||o(),e++,a("(");let D=S();return a(")"),p(),{s:"do",c:D,body:F}}case"for":{if(e++,a("("),r("name")&&s(1).t==="kw"&&s(1).v==="in"&&s(2).t==="name"&&s(3).t==="op"&&s(3).v===")"){let ae=t[e].v,ke=t[e+2].v;return e+=4,{s:"forin",v:ae,arr:ke,body:h()}}if(i("(")&&s(1).t==="name"&&s(2).t==="kw"&&s(2).v==="in"&&s(3).t==="name"&&s(4).v===")"&&s(5).v===")"){let ae=t[e+1].v,ke=t[e+3].v;return e+=6,{s:"forin",v:ae,arr:ke,body:h()}}let F=i(";")?null:w();a(";"),c();let D=i(";")?null:S();a(";"),c();let L=i(")")?null:w();return a(")"),i(";")?(e++,{s:"for",init:F,c:D,step:L,body:{s:"block",stmts:[]}}):{s:"for",init:F,c:D,step:L,body:h()}}case"break":return e++,p(),{s:"break"};case"continue":return e++,p(),{s:"continue"};case"next":return e++,p(),{s:"next"};case"nextfile":return e++,p(),{s:"nextfile"};case"exit":{e++;let F=i(";")||r("nl")||i("}")||r("eof")?null:S();return p(),{s:"exit",e:F}}case"return":{e++;let F=i(";")||r("nl")||i("}")||r("eof")?null:S();return p(),{s:"return",e:F}}case"delete":{e++;let F=t[e++];if(F.t!=="name"&&o(F),i("[")){e++;let D=$();return a("]"),p(),{s:"delete",name:F.v,idx:D}}return p(),{s:"delete",name:F.v,idx:null}}}let C=w();return p(),C},w=()=>{if(r("kw","print")||r("kw","printf")){let k=t[e++].v,C=[];if(!(i(";")||r("nl")||i("}")||i(">")||i(">>")||i("|")||r("eof")))if(i("(")){let D=e;e++;let L=[S(!1)];for(;i(",");)e++,c(),L.push(S(!1));i(")")&&(s(1).t==="nl"||s(1).t==="eof"||["}",";",">",">>","|"].includes(s(1).v))?(e++,C=L):(e=D,C=v())}else C=v();let F=null;return(i(">")||i(">>")||i("|"))&&(F={op:t[e++].v,e:I(!0)}),{s:k,args:C,redir:F}}return{s:"expr",e:S()}},v=()=>{let k=[S(!0)];for(;i(",");)e++,c(),k.push(S(!0));return k},$=()=>{let k=[S()];for(;i(",");)e++,c(),k.push(S());return k},S=(k=!1)=>b(k),T=k=>k.e==="var"||k.e==="idx"||k.e==="field",b=k=>{let C=N(k);if(i("?")){e++,c();let D=b(k);c(),a(":"),c();let L=b(k);return{e:"?",c:C,a:D,b:L}}let F=t[e];return F.t==="op"&&["=","+=","-=","*=","/=","%=","^="].includes(F.v)&&T(C)?(e++,c(),{e:"assign",op:F.v,l:C,r:b(k)}):C},N=k=>{let C=y(k);for(;i("||");)e++,c(),C={e:"||",a:C,b:y(k)};return C},y=k=>{let C=x(k);for(;i("&&");)e++,c(),C={e:"&&",a:C,b:x(k)};return C},x=k=>{let C=M(k);for(;r("kw","in");){e++;let F=t[e++];F.t!=="name"&&o(F),C={e:"in",keys:C.e==="group"?C.list:[C],arr:F.v}}return C},M=k=>{let C=R(k);for(;i("~")||i("!~");){let F=t[e++].v,D=R(k);C={e:F,a:C,re:D}}return C},R=k=>{let C=O(k),F=t[e];if(F.t==="op"&&["<","<=","!=","==",">=",...k?[]:[">"]].includes(F.v)){e++;let D=O(k);return{e:"cmp",op:F.v,a:C,b:D}}return C},E=()=>{let k=t[e];return k.t==="num"||k.t==="str"||k.t==="ere"||k.t==="name"||k.t==="funcname"||k.t==="builtin"||k.t==="op"&&(k.v==="$"||k.v==="("||k.v==="!"||k.v==="-"||k.v==="+"||k.v==="++"||k.v==="--")?!0:(k.t==="kw"&&k.v==="getline",!1)},O=k=>{let C=W();for(;;){let F=t[e];if(!E()||F.t==="op"&&(F.v==="-"||F.v==="+")||F.t==="kw"&&F.v==="in")break;let D=W();C={e:"cat",a:C,b:D}}for(;i("|")&&s(1).t==="kw"&&s(1).v==="getline";){e+=2;let F=null;(r("name")||i("$"))&&(F=je()),C={e:"getline",src:"cmd",cmd:C,v:F}}return C},I=()=>{let k=W();for(;E()&&!(i("-")||i("+"));)k={e:"cat",a:k,b:W()};return k},W=()=>{let k=V();for(;i("+")||i("-");)k={e:"bin",op:t[e++].v,a:k,b:V()};return k},V=()=>{let k=Z();for(;i("*")||i("/")||i("%");)k={e:"bin",op:t[e++].v,a:k,b:Z()};return k},Z=()=>i("!")?(e++,{e:"!",a:Z()}):i("-")?(e++,{e:"neg",a:Z()}):i("+")?(e++,{e:"pos",a:Z()}):he(),he=()=>{let k=te();if(i("^")){e++;let C=i("-")||i("+")||i("!")?Z():he();return{e:"bin",op:"^",a:k,b:C}}return k},te=()=>{if(i("++")||i("--")){let C=t[e++].v,F=je();return{e:"pre",op:C,l:F}}let k=ye();return(i("++")||i("--"))&&T(k)?{e:"post",op:t[e++].v,l:k}:k},je=()=>{if(i("$"))return e++,{e:"field",i:Ae()};let k=t[e++];if(k.t!=="name"&&o(k),i("[")){e++;let C=$();return a("]"),{e:"idx",name:k.v,idx:C}}return{e:"var",name:k.v}},Ae=()=>i("++")||i("--")?{e:"pre",op:t[e++].v,l:je()}:i("-")?(e++,{e:"neg",a:Ae()}):ye(),ye=()=>{let k=t[e++];switch(k.t){case"num":return{e:"num",v:k.v};case"str":return{e:"str",v:k.v};case"ere":return{e:"ere",v:k.v};case"name":if(i("[")){e++;let C=$();return a("]"),{e:"idx",name:k.v,idx:C}}return{e:"var",name:k.v};case"funcname":{a("(");let C=[];for(c();!i(")");)C.push(S()),c(),i(",")?(e++,c()):i(")")||o();return e++,{e:"call",name:k.v,args:C}}case"builtin":{let C=[];if(i("(")){for(e++,c();!i(")");)C.push(S()),c(),i(",")?(e++,c()):i(")")||o();e++}else k.v!=="length"&&o();return{e:"builtin",name:k.v,args:C}}case"kw":if(k.v==="getline"){let C=null;return(r("name")||i("$"))&&(C=je()),i("<")?(e++,{e:"getline",src:"file",file:te(),v:C}):{e:"getline",src:"main",v:C}}break;case"op":if(k.v==="$")return{e:"field",i:Ae()};if(k.v==="("){c();let C=S();if(c(),i(",")){let F=[C];for(;i(",");)e++,c(),F.push(S()),c();return a(")"),{e:"group",list:F}}return a(")"),{e:"paren",a:C}}if(k.v==="-")return{e:"neg",a:Z()};if(k.v==="!")return{e:"!",a:Z()}}e--,o()};return d(),{items:f,funcs:u}}var ht=n=>/^[ \t\n]*[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?[ \t\n]*$/.test(n)||/^[ \t\n]*[+-]?(inf|nan)[ \t\n]*$/i.test(n);function dt(n){let t=/^[ \t\n\r\f\v]*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)/.exec(n);if(t)return parseFloat(t[1]);let e=/^[ \t\n]*([+-]?)(inf|nan)/i.exec(n);return e?e[2].toLowerCase()==="nan"?NaN:e[1]==="-"?-1/0:1/0:0}function Lt(n){let t=n.args,e=0,s=null,r=null,i=[];for(;e<t.length;){let l=t[e];if(l==="--"){e++;break}if(l.startsWith("-F")){s=l.length>2?l.slice(2):t[++e],e++;continue}if(l.startsWith("-v")){let f=l.length>2?l.slice(2):t[++e];i.push(f),e++;continue}if(l==="-f"){let f=t[++e];try{r=(r||"")+n.fs.readFile(n.sh.cwd,f)+`
`}catch(u){return n.err(`awk: fatal: can't open source file \`${f}' for reading: ${P[u.code]||u.message}
`),2}e++;continue}if(l==="--posix"||l==="--re-interval"||l==="-e"){e++;continue}if(/^-.+/.test(l)&&r===null)return n.err(`awk: not an option: ${l}
`),2;break}if(r===null){if(e>=t.length)return n.err(`usage: awk [-F fs][-v var=value][prog | -f progfile][file ...]
`),2;r=t[e++]}let o=t.slice(e),a;try{a=Nn(r)}catch(l){if(l instanceof B)return n.err(`awk: ${l.message}
`),2;throw l}let c=new pt(n,a);s!==null&&c.setVar("FS",s==="t"?"	":se(s,{printf:!0})[0]);for(let l of i){let f=/^([A-Za-z_]\w*)=([\s\S]*)$/.exec(l);if(!f)return n.err(`awk: invalid -v argument: ${l}
`),2;c.setVar(f[1],new H(se(f[2],{printf:!0})[0]))}return c.setArgs(o),c.run(o)}var pt=class{constructor(t,e){this.ctx=t,this.prog=e,this.g=new Map,this.arrays=new Map,this.frames=[],this.fields=null,this.record="",this.nf=0,this.outFiles=new Map,this.pipes=new Map,this.inFiles=new Map,this.setVar("FS"," "),this.setVar("OFS"," "),this.setVar("ORS",`
`),this.setVar("RS",`
`),this.setVar("NR",0),this.setVar("FNR",0),this.setVar("SUBSEP",""),this.setVar("CONVFMT","%.6g"),this.setVar("OFMT","%.6g"),this.setVar("RSTART",0),this.setVar("RLENGTH",-1),this.setVar("FILENAME","");let s=new Map;for(let r of t.sh.scopes)for(let[i,o]of r)o.x&&!o.unset&&s.set(i,new H(o.v??""));this.arrays.set("ENVIRON",s),this.randSeed=0,this.rng=zt(0),this.out="",this.reCache=new Map}setArgs(t){let e=new Map([["0","awk"]]);t.forEach((s,r)=>e.set(String(r+1),new H(s))),this.arrays.set("ARGV",e),this.setVar("ARGC",t.length+1)}flushOut(){this.out&&(this.ctx.out(this.out),this.out="")}write(t){this.out+=t,this.out.length>65536&&this.flushOut()}scope(t){let e=this.frames[this.frames.length-1];return e&&e.has(t)?e:null}getVar(t){if(t==="NF")return this.ensureFields(),this.nf;let e=this.scope(t);if(e){let r=e.get(t);if(r instanceof Map||r&&r.arrRef)throw new B(`attempt to use array \`${t}' in a scalar context`);return r===void 0?K:r}if(this.arrays.has(t))throw new B(`attempt to use array \`${t}' in a scalar context`);let s=this.g.get(t);return s===void 0?K:s}setVar(t,e){if(t==="NF"){this.ensureFields();let r=Math.trunc(this.num(e));if(r<this.nf)this.fields.length=r;else for(;this.fields.length<r;)this.fields.push("");this.nf=r,this.rebuild();return}let s=this.scope(t);if(s){s.set(t,e);return}this.g.set(t,e)}arr(t,e=!0){let s=this.scope(t);if(s){let i=s.get(t);if(i&&i.arrRef)return i.arrRef;if(i===void 0||i===K){if(!e)return null;let o=new Map;return s.set(t,{arrRef:o}),o}throw new B(`attempt to use scalar \`${t}' as an array`)}if(this.g.has(t)&&this.g.get(t)!==K)throw new B(`attempt to use scalar \`${t}' as an array`);let r=this.arrays.get(t);if(!r){if(!e)return null;r=new Map,this.arrays.set(t,r)}return r}num(t){return typeof t=="number"?t:t===K||t===void 0||t===null?0:t instanceof H?dt(t.s):dt(String(t))}numStr(t,e){if(Number.isInteger(t)&&Math.abs(t)<1e16)return String(t);if(!isFinite(t))return isNaN(t)?"+nan":t<0?"-inf":"+inf";if(Number.isInteger(t))return pe({flags:"",conv:"d",width:null,prec:null},t,{num:r=>r});let s=e||this.str(this.g.get("CONVFMT")??"%.6g");return this.sprintf(s,[t])}str(t){return typeof t=="string"?t:typeof t=="number"?this.numStr(t):t instanceof H?t.s:""}outStr(t){return typeof t=="number"?this.numStr(t,this.str(this.g.get("OFMT")??"%.6g")):this.str(t)}truthy(t){return typeof t=="number"?t!==0:t===K?!1:t instanceof H?ht(t.s)?dt(t.s)!==0:t.s!=="":t!==""}isNumLike(t){return typeof t=="number"||t===K||t instanceof H&&ht(t.s)}compare(t,e){if(this.isNumLike(t)&&this.isNumLike(e)){let i=this.num(t),o=this.num(e);return i<o?-1:i>o?1:0}let s=this.str(t),r=this.str(e);return s<r?-1:s>r?1:0}regex(t,e=""){let s=t&&t.ere!==void 0?t.ere:this.str(t),r=s+"/"+e,i=this.reCache.get(r);if(!i){try{i=$e(s,{ere:!0}),i=new RegExp(i.source,e)}catch{throw new B(`fatal: invalid regex: ${s}`)}this.reCache.size>200&&this.reCache.clear(),this.reCache.set(r,i)}return i}setRecord(t){this.record=t,this.fields=null}ensureFields(){this.fields||(this.fields=this.split(this.record,this.g.get("FS")),this.nf=this.fields.length)}split(t,e){let s=this.str(e??" ");if(s===" "){let i=t.replace(/^[ \t\n]+|[ \t\n]+$/g,"");return i===""?[]:i.split(/[ \t\n]+/)}if(t==="")return[];if(s==="")return[...t];if(s.length===1&&s!=="\\")return t.split(s);if(s==="	")return t.split("	");let r=this.regex(s,"g");return t.split(r).filter((i,o,a)=>i!==void 0)}getField(t){if(t=Math.trunc(t),t<0)throw new B(`trying to access out of range field ${t}`);return t===0?new H(this.record):(this.ensureFields(),t<=this.nf?new H(this.fields[t-1]):K)}setField(t,e){if(t=Math.trunc(t),t<0)throw new B(`trying to access out of range field ${t}`);if(t===0){this.setRecord(this.str(e));return}for(this.ensureFields();this.fields.length<t;)this.fields.push("");this.fields[t-1]=this.str(e),this.nf=this.fields.length,this.rebuild()}rebuild(){this.record=this.fields.join(this.str(this.g.get("OFS")))}key(t){return t.map(e=>this.str(this.ev(e))).join(this.str(this.g.get("SUBSEP")))}lval(t){if(t.e==="var")return{get:()=>this.getVar(t.name),set:e=>this.setVar(t.name,e)};if(t.e==="idx"){let e=this.arr(t.name),s=this.key(t.idx);return{get:()=>e.has(s)?e.get(s):(e.set(s,K),K),set:r=>e.set(s,r)}}if(t.e==="field"){let e=this.num(this.ev(t.i));return{get:()=>this.getField(e),set:s=>this.setField(e,s)}}throw new B("invalid assignment target")}ev(t){switch(t.e){case"num":return t.v;case"str":return t.v;case"ere":return this.regex({ere:t.v}).test(this.record)?1:0;case"var":return this.getVar(t.name);case"idx":{let e=this.arr(t.name),s=this.key(t.idx);return e.has(s)||e.set(s,K),e.get(s)}case"field":return this.getField(this.num(this.ev(t.i)));case"paren":return this.ev(t.a);case"group":return this.key(t.list);case"assign":{let e=this.lval(t.l),s=this.ev(t.r);return t.op!=="="?s=this.arith(t.op[0],this.num(e.get()),this.num(s)):s instanceof H?s=new H(s.s):s===K&&(s=K),e.set(s),s}case"?":return this.truthy(this.ev(t.c))?this.ev(t.a):this.ev(t.b);case"||":return this.truthy(this.ev(t.a))||this.truthy(this.ev(t.b))?1:0;case"&&":return this.truthy(this.ev(t.a))&&this.truthy(this.ev(t.b))?1:0;case"in":return this.arr(t.arr).has(this.key(t.keys))?1:0;case"~":case"!~":{let e=this.str(this.ev(t.a)),r=(t.re.e==="ere"?this.regex({ere:t.re.v}):this.regex(this.ev(t.re))).test(e);return t.e==="~"===r?1:0}case"cmp":{let e=this.compare(this.ev(t.a),this.ev(t.b));return{"<":e<0,"<=":e<=0,">":e>0,">=":e>=0,"==":e===0,"!=":e!==0}[t.op]?1:0}case"cat":return this.str(this.ev(t.a))+this.str(this.ev(t.b));case"bin":return this.arith(t.op,this.num(this.ev(t.a)),this.num(this.ev(t.b)));case"neg":return-this.num(this.ev(t.a));case"pos":return this.num(this.ev(t.a));case"!":return this.truthy(this.ev(t.a))?0:1;case"pre":case"post":{let e=this.lval(t.l),s=this.num(e.get()),r=t.op==="++"?s+1:s-1;return e.set(r),t.e==="pre"?r:s}case"call":return this.call(t);case"builtin":return this.builtin(t);case"getline":return this.getline(t)}throw new B("bad expression")}arith(t,e,s){switch(t){case"+":return e+s;case"-":return e-s;case"*":return e*s;case"/":if(s===0)throw new B("fatal: division by zero attempted");return e/s;case"%":if(s===0)throw new B("fatal: division by zero attempted in `%'");return e%s;case"^":return Math.pow(e,s)}return 0}call(t){let e=this.prog.funcs[t.name];if(!e)throw new B(`fatal: function \`${t.name}' not defined`);if(this.frames.length>300)throw new B("fatal: function call nesting too deep");let s=new Map;e.params.forEach((r,i)=>{let o=t.args[i];if(!o){s.set(r,void 0);return}if(o.e==="var"){let a=this.scope(o.name),c=a?a.get(o.name):void 0;if(c&&c.arrRef){s.set(r,{arrRef:c.arrRef});return}if(!a&&this.arrays.has(o.name)){s.set(r,{arrRef:this.arrays.get(o.name)});return}if((c===void 0||c===K)&&(a||!this.g.has(o.name))&&Cn(e,r)){let l=new Map;a?a.set(o.name,{arrRef:l}):this.arrays.set(o.name,l),s.set(r,{arrRef:l});return}}s.set(r,this.ev(o))}),this.frames.push(s);try{return this.exec(e.body),K}catch(r){if(r instanceof Ge)return r.v;throw r}finally{this.frames.pop()}}sprintf(t,e){let s=Ne(t),r="",i=0,o={awk:!0,num:a=>this.num(a)};for(let a of s){if(typeof a=="string"){r+=a;continue}if(a.bad){r+=a.bad;continue}let c={...a};c.width=c.width==="*"?Math.trunc(this.num(e[i++])):c.width!=null?parseInt(c.width,10):null,c.width!=null&&c.width<0&&(c.flags+="-",c.width=-c.width),c.prec=c.prec==="*"?Math.trunc(this.num(e[i++])):c.prec!==void 0?c.prec===""?0:parseInt(c.prec,10):null;let l=e[i++];if(l===void 0)throw new B("fatal: not enough arguments to satisfy format string");c.conv==="s"?l=typeof l=="number"?this.numStr(l):this.str(l):c.conv==="c"?l=typeof l=="number"?l:l instanceof H&&ht(l.s)?this.num(l):this.str(l):l=this.num(l),c.conv==="c"&&typeof l=="number"&&(l=String.fromCharCode(l)),r+=pe(c.conv==="c"?{...c,conv:"s",prec:null}:c,l,o)}return r}subst(t,e){let s=t.args[0],r=this.str(this.ev(t.args[1])),i=t.args[2]||{e:"field",i:{e:"num",v:0}},o=this.lval(i),a=this.str(o.get()),c=s.e==="ere"?this.regex({ere:s.v},"g"):this.regex(this.ev(s),"g");c.lastIndex=0;let l="",f=0,u=0,d,g=h=>{let m="";for(let w=0;w<r.length;w++){let v=r[w];if(v==="\\"&&(r[w+1]==="&"||r[w+1]==="\\")){m+=r[++w];continue}m+=v==="&"?h:v}return m},p=-1;for(;d=c.exec(a);){if(d[0]===""&&d.index===p){if(d.index<a.length&&(l+=a[d.index]),c.lastIndex=d.index+1,f=c.lastIndex,f>a.length)break;continue}if(p=d.index+d[0].length,l+=a.slice(f,d.index)+g(d[0]),u++,d[0]===""&&(d.index<a.length&&(l+=a[d.index]),c.lastIndex=d.index+1),f=c.lastIndex,!e||f>a.length)break}return u&&(l+=a.slice(f),o.set(l)),u}builtin(t){let e=t.args,s=i=>this.str(this.ev(e[i])),r=i=>this.num(this.ev(e[i]));switch(t.name){case"length":{if(!e.length)return[...this.record].length;if(e[0].e==="var"){let i=this.scope(e[0].name),o=i?i.get(e[0].name):null;if(o&&o.arrRef)return o.arrRef.size;if(!i&&this.arrays.has(e[0].name))return this.arrays.get(e[0].name).size}return[...s(0)].length}case"substr":{let i=[...s(0)],o=r(1),a=e.length>2,c=a?r(2):1/0,l=o<1?1:Math.trunc(o),f=a?l+Math.trunc(c):1/0;return f>i.length+1&&(f=i.length+1),f<=l?"":i.slice(l-1,f-1).join("")}case"index":{let i=s(0),o=s(1),a=i.indexOf(o);return a<0?0:[...i.slice(0,a)].length+1}case"split":{let i=s(0);if(e[1].e!=="var")throw new B("split: second argument is not an array");let o=this.arr(e[1].name);o.clear();let a;if(e.length>2){let c=e[2].e==="ere"?{ere:e[2].v}:this.ev(e[2]);a=c&&c.ere!==void 0?i===""?[]:i.split(this.regex(c,"g")):this.split(i,c)}else a=this.split(i,this.g.get("FS"));return a.forEach((c,l)=>o.set(String(l+1),new H(c))),a.length}case"sub":return this.subst(t,!1);case"gsub":return this.subst(t,!0);case"gensub":{let i=e[0].e==="ere"?this.regex({ere:e[0].v},"g"):this.regex(this.ev(e[0]),"g"),o=s(1),a=this.ev(e[2]),c=e.length>3?s(3):this.record,l=/^[gG]/.test(this.str(a))?0:Math.max(1,Math.trunc(this.num(a))),f=0;return c.replace(i,(...u)=>(f++,l&&f!==l?u[0]:o.replace(/\\(\d)|&/g,(d,g)=>d==="&"?u[0]:u[+g]??"")))}case"match":{let i=s(0),a=(e[1].e==="ere"?this.regex({ere:e[1].v}):this.regex(this.ev(e[1]))).exec(i);if(e[2]&&e[2].e==="var"){let c=this.arr(e[2].name);c.clear(),a&&a.forEach((l,f)=>c.set(String(f),new H(l??"")))}return a?(this.setVar("RSTART",[...i.slice(0,a.index)].length+1),this.setVar("RLENGTH",[...a[0]].length),[...i.slice(0,a.index)].length+1):(this.setVar("RSTART",0),this.setVar("RLENGTH",-1),0)}case"sprintf":{if(!e.length)throw new B("sprintf: no arguments");return this.sprintf(s(0),e.slice(1).map(i=>this.ev(i)))}case"sin":return Math.sin(r(0));case"cos":return Math.cos(r(0));case"atan2":return Math.atan2(r(0),r(1));case"exp":return Math.exp(r(0));case"log":return Math.log(r(0));case"sqrt":return Math.sqrt(r(0));case"int":return Math.trunc(r(0));case"rand":return this.rng();case"srand":{let i=this.randSeed;return this.randSeed=e.length?r(0):0,this.rng=zt(this.randSeed),i}case"tolower":return s(0).toLowerCase();case"toupper":return s(0).toUpperCase();case"systime":return 1790656200;case"strftime":return"Tue Sep 29 10:00:00 IST 2026";case"system":return this.flushAll(),this.ctx.sh.captureRun(s(0),"",!0,this.ctx.fds).status;case"close":{let i=s(0);return this.closeStream(i)}case"fflush":return this.flushOut(),0;case"asort":case"asorti":{let i=this.arr(e[0].name),o=t.name==="asort"?[...i.values()]:[...i.keys()];o.sort((c,l)=>this.compare(c,l));let a=e[1]?this.arr(e[1].name):i;return a.clear(),o.forEach((c,l)=>a.set(String(l+1),c)),o.length}}throw new B(`function ${t.name} not supported`)}closeStream(t){if(this.pipes.has(t)){let e=this.pipes.get(t);return this.pipes.delete(t),this.flushOut(),this.ctx.sh.captureRun(t,e,!0,this.ctx.fds).status}return this.outFiles.has(t)?(this.outFiles.delete(t),0):this.inFiles.has(t)?(this.inFiles.delete(t),0):this.cmdIn&&this.cmdIn.has(t)?(this.cmdIn.delete(t),0):-1}flushAll(){this.flushOut()}getline(t){let e=null;if(t.src==="main"){let i=this.nextRecord();return i===null?0:(t.v?(this.lval(t.v).set(new H(i)),this.incNR()):(this.setRecord(i),this.incNR()),1)}if(t.src==="file"){let i=this.str(this.ev(t.file)),o=this.inFiles.get(i);if(!o){let a;try{a=i==="-"||i==="/dev/stdin"?this.ctx.stdin?this.ctx.stdin.readAll():"":this.ctx.fs.readFile(this.ctx.sh.cwd,i)}catch(c){if(c instanceof j)return-1;throw c}o={recs:this.records(a),i:0},this.inFiles.set(i,o)}return o.i>=o.recs.length?0:(e=o.recs[o.i++],t.v?this.lval(t.v).set(new H(e)):(this.setRecord(e),this.setVar("NR",this.num(this.g.get("NR"))+1)),1)}let s=this.str(this.ev(t.cmd));this.cmdIn=this.cmdIn||new Map;let r=this.cmdIn.get(s);if(!r){this.flushOut();let i=this.ctx.sh.captureRun(s,"",!1,this.ctx.fds);r={recs:this.records(i.out),i:0},this.cmdIn.set(s,r)}return r.i>=r.recs.length?0:(e=r.recs[r.i++],t.v?this.lval(t.v).set(new H(e)):(this.setRecord(e),this.setVar("NR",this.num(this.g.get("NR"))+1)),1)}incNR(){this.setVar("NR",this.num(this.g.get("NR"))+1),this.setVar("FNR",this.num(this.g.get("FNR"))+1)}records(t){let e=this.str(this.g.get("RS"));if(e===`
`){let r=t.split(`
`);return r[r.length-1]===""&&r.pop(),r}if(e==="")return t.replace(/^\n+/,"").split(/\n\n+/).map(r=>r.replace(/\n+$/,"")).filter(r=>r!=="");let s;return e.length===1?s=t.split(e):s=t.split(this.regex(e,"g")),s.length&&(s[s.length-1]===""||s[s.length-1]===`
`)&&s.pop(),s}nextRecord(){for(;;){if(this.cur&&this.cur.i<this.cur.recs.length)return this.cur.recs[this.cur.i++];if(!this.openNext())return null}}openNext(){let t=this.arrays.get("ARGV"),e=Math.trunc(this.num(this.g.get("ARGC")));for(;this.argi<e;){let s=this.argi++,r=t.get(String(s)),i=r===void 0?"":this.str(r);if(i==="")continue;let o=/^([A-Za-z_]\w*)=([\s\S]*)$/.exec(i);if(o){this.setVar(o[1],new H(se(o[2],{printf:!0})[0]));continue}this.usedFile=!0;let a;if(i==="-"||i==="/dev/stdin")a=this.ctx.stdin?this.ctx.stdin.readAll():"";else try{a=this.ctx.fs.readFile(this.ctx.sh.cwd,i)}catch(c){throw c instanceof j?(this.flushOut(),this.ctx.err(`awk: fatal: cannot open file \`${i}' for reading: ${P[c.code]}
`),this.fatal=2,new Le(2)):c}return this.setVar("FILENAME",i),this.setVar("FNR",0),this.cur={recs:this.records(a),i:0},!0}return this.usedFile?!1:(this.usedFile=!0,this.cur={recs:this.records(this.ctx.stdin?this.ctx.stdin.readAll():""),i:0},this.setVar("FNR",0),!0)}printTo(t,e){if(!t){this.write(e);return}let s=this.str(this.ev(t.e));if(t.op==="|"){this.pipes.set(s,(this.pipes.get(s)||"")+e);return}if(s==="/dev/stdout"||s==="-"){this.write(e);return}if(s==="/dev/stderr"){this.flushOut(),this.ctx.err(e);return}try{this.outFiles.has(s)||(this.ctx.fs.writeFile(this.ctx.sh.cwd,s,"",t.op===">>"),this.outFiles.set(s,!0)),this.ctx.fs.writeFile(this.ctx.sh.cwd,s,e,!0)}catch(r){throw r instanceof j?new B(`fatal: can't redirect to \`${s}' (${P[r.code]})`):r}}exec(t){switch(this.ctx.step(),t.s){case"block":for(let e of t.stmts)this.exec(e);return;case"expr":this.ev(t.e);return;case"print":{let e=t.args.length?t.args.map(s=>this.outStr(this.ev(s))).join(this.str(this.g.get("OFS"))):this.record;this.printTo(t.redir,e+this.str(this.g.get("ORS")));return}case"printf":{if(!t.args.length)throw new B("printf: no format");let e=t.args.map(s=>this.ev(s));this.printTo(t.redir,this.sprintf(this.str(e[0]),e.slice(1)));return}case"if":this.truthy(this.ev(t.c))?this.exec(t.a):t.b&&this.exec(t.b);return;case"while":for(;this.truthy(this.ev(t.c));){this.ctx.step();try{this.exec(t.body)}catch(e){if(e instanceof be)break;if(e instanceof Se)continue;throw e}}return;case"do":do{this.ctx.step();try{this.exec(t.body)}catch(e){if(e instanceof be)break;if(e instanceof Se)continue;throw e}}while(this.truthy(this.ev(t.c)));return;case"for":for(t.init&&this.exec(t.init);!t.c||this.truthy(this.ev(t.c));){this.ctx.step();try{this.exec(t.body)}catch(e){if(e instanceof be)break;if(!(e instanceof Se))throw e}t.step&&this.exec(t.step)}return;case"forin":{let e=this.arr(t.arr);for(let s of[...e.keys()])if(e.has(s)){this.ctx.step(),this.setVar(t.v,new H(s));try{this.exec(t.body)}catch(r){if(r instanceof be)break;if(r instanceof Se)continue;throw r}}return}case"break":throw new be;case"continue":throw new Se;case"next":throw this.inEnd||this.inBegin?new B("fatal: `next' used in "+(this.inEnd?"END":"BEGIN")+" action"):new Ke;case"nextfile":throw new Qe;case"exit":throw new Le(t.e?Math.trunc(this.num(this.ev(t.e))):null);case"return":throw new Ge(t.e?this.ev(t.e):K);case"delete":{let e=this.arr(t.name);t.idx?e.delete(this.key(t.idx)):e.clear();return}}}run(){let{items:t}=this.prog,e=t.filter(a=>a.kind==="BEGIN"),s=t.filter(a=>a.kind==="main"),r=t.filter(a=>a.kind==="END");this.argi=1,this.usedFile=!1;let i=0,o=!1;try{try{this.inBegin=!0;for(let a of e)this.exec(a.body);if(this.inBegin=!1,s.length||r.length)for(;;){let a=this.nextRecord();if(a===null)break;this.setRecord(a),this.incNR();try{for(let c of s){let l;c.pat2?c.inRange?(l=!0,this.truthy(this.ev(c.pat2))&&(c.inRange=!1)):this.truthy(this.ev(c.pat))?(c.inRange=!0,l=!0,this.truthy(this.ev(c.pat2))&&(c.inRange=!1)):l=!1:l=!c.pat||this.truthy(this.ev(c.pat)),l&&(c.body?this.exec(c.body):this.write(this.record+this.str(this.g.get("ORS"))))}}catch(c){if(c instanceof Ke)continue;if(c instanceof Qe){this.cur&&(this.cur.i=this.cur.recs.length);continue}throw c}}}catch(a){if(!(a instanceof Le))throw a;if(a.code!==null&&(i=a.code),o=!0,this.fatal)return this.flushOut(),this.fatal}try{this.inEnd=!0;for(let a of r)this.exec(a.body)}catch(a){if(!(a instanceof Le))throw a;a.code!==null&&(i=a.code)}}catch(a){if(this.flushOut(),a instanceof B)return this.ctx.err(`awk: ${a.message.startsWith("fatal")?"cmd. line:1: "+a.message:"cmd. line:1: fatal: "+a.message}
`),2;if(a instanceof be||a instanceof Se)return this.ctx.err("awk: cmd. line:1: error: `break' is not allowed outside a loop\n"),1;if(a instanceof Ge)return this.ctx.err("awk: cmd. line:1: error: `return' used outside function context\n"),1;throw a}this.flushOut();for(let[a]of[...this.pipes])this.closeStream(a);return i&255}};function Cn(n,t){let e=JSON.stringify(n.body);return e.includes(`"name":"${t}","idx"`)||e.includes(`"arr":"${t}"`)||new RegExp(`"e":"var","name":"${t}"\\}\\]`).test(e)&&/"split"|"delete"/.test(e)}function zt(n){let t=Math.trunc(n)+1831565813>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var We=class extends Error{};function Tn(n,t){let e=0,s=n.length,r=[],i=[],o=r,a=h=>{throw new We(`-e expression #1, char ${e}: ${h}`)},c=()=>{for(;e<s&&(n[e]===" "||n[e]==="	");)e++},l=h=>{let m="";for(;e<s&&n[e]!==h;){if(n[e]==="\\"&&e+1<s){if(n[e+1]===h){m+=h==="/"?"\\/":/[.*[\]^$\\+?(){}|]/.test(h)?"\\"+h:h,e+=2;continue}if(n[e+1]==="n"){m+="\\n",e+=2;continue}m+=n[e]+n[e+1],e+=2;continue}if(n[e]==="["){let w=e+1;for(n[w]==="^"&&w++,n[w]==="]"&&w++;w<s&&n[w]!=="]";){if(n[w]==="["&&/[:.=]/.test(n[w+1]||"")){let v=n.indexOf(n[w+1]+"]",w+2);if(v>0){w=v+2;continue}}w++}if(w<s){m+=n.slice(e,w+1),e=w+1;continue}}n[e]===`
`&&h!==`
`&&a("unterminated address regex"),m+=n[e++]}return e>=s?null:(e++,m)},f=(h,m)=>{if(h==="")return{last:!0,flags:m};let w=lt(h,t).replace(/\\\//g,"/");try{return{re:new RegExp(w,m)}}catch{a("Invalid regular expression")}},u=()=>{if(c(),/\d/.test(n[e])){let h=/^\d+/.exec(n.slice(e))[0];if(e+=h.length,n[e]==="~"){e++;let m=/^\d+/.exec(n.slice(e)),w=m?+m[0]:0;return m&&(e+=m[0].length),{t:"step",first:+h,step:w}}return{t:"line",n:+h}}if(n[e]==="$")return e++,{t:"last"};if(n[e]==="/"||n[e]==="\\"){let h="/";n[e]==="\\"?(h=n[e+1],e+=2):e++;let m=l(h);m===null&&a("unterminated address regex");let w="";for(;n[e]==="I"||n[e]==="M";)w+=n[e]==="I"?"i":"m",e++;return{t:"re",...f(m,w)}}return null},d=()=>{c();let h="";for(;e<s&&n[e]!==`
`&&n[e]!==";"&&n[e]!=="}";)h+=n[e++];return h.trim()},g=()=>{c(),n[e]==="\\"&&(e++,n[e]===`
`?e++:c());let h="";for(;e<s&&n[e]!==`
`;){if(n[e]==="\\"&&e+1<s){if(n[e+1]===`
`){h+=`
`,e+=2;continue}h+=n[e+1]==="t"?"	":n[e+1],e+=2;continue}h+=n[e++]}return h},p=()=>{c();let h="";for(;e<s&&n[e]!==`
`;)h+=n[e++];return h.trim()};for(;e<s;){for(;e<s&&/[\s;]/.test(n[e]);)e++;if(e>=s)break;if(n[e]==="#"){for(;e<s&&n[e]!==`
`;)e++;continue}let h={a1:null,a2:null,neg:!1};if(h.a1=u(),h.a1&&(c(),n[e]===","))if(e++,c(),n[e]==="+"||n[e]==="~"){let w=n[e++],v=/^\d+/.exec(n.slice(e));v||a("expected number"),e+=v[0].length,h.a2={t:w==="+"?"plus":"mult",n:+v[0]}}else h.a2=u(),h.a2||a("unexpected `,'");for(c();n[e]==="!";)h.neg=!0,e++,c();let m=n[e++];switch(m===void 0&&a("missing command"),h.cmd=m,m){case"{":h.body=[],i.push(o),o.push(h),o=h.body;continue;case"}":i.length||a("unexpected `}'"),o=i.pop();continue;case"s":{let w=n[e++];(!w||w===`
`||w==="\\")&&a("unterminated `s' command");let v=l(w);v===null&&a("unterminated `s' command");let $="";for(;e<s&&n[e]!==w;){if(n[e]==="\\"&&e+1<s){if(n[e+1]===w){$+=w==="&"?"\\&":w,e+=2;continue}$+=n[e]+n[e+1],e+=2;continue}if(n[e]===`
`){$+=`
`,e++;continue}$+=n[e++]}e>=s&&a("unterminated `s' command"),e++;let S="",T=!1,b=!1,N=1,y=null;for(;;){let x=n[e];if(x==="g")T=!0,e++;else if(x==="p")b=!0,e++;else if(x==="i"||x==="I")S+="i",e++;else if(x==="m"||x==="M")S+="m",e++;else if(x==="e")e++;else if(x&&/\d/.test(x)){let M=/^\d+/.exec(n.slice(e));N=+M[0],e+=M[0].length}else if(x==="w"){e++,y=p();break}else break}c(),e<s&&!/[;\n}#]/.test(n[e])&&a("unknown option to `s'"),Object.assign(h,f(v,S+"g"),{rep:$,g:T,p:b,nth:N,w:y,reFlags:S});break}case"y":{let w=n[e++],v=l(w),$=l(w);(v===null||$===null)&&a("unterminated `y' command");let S=N=>N.replace(/\\n/g,`
`).replace(/\\\\/g,"\\"),T=[...S(v)],b=[...S($)];T.length!==b.length&&a("strings for `y' command are different lengths"),h.map=new Map(T.map((N,y)=>[N,b[y]]));break}case"a":case"i":case"c":h.text=g();break;case":":h.label=d(),h.label||a('":" lacks a label');break;case"b":case"t":case"T":h.label=d();break;case"r":case"R":case"w":case"W":h.file=p();break;case"q":case"Q":case"l":case"L":{c();let w=/^\d+/.exec(n.slice(e));w&&(h.code=+w[0],e+=w[0].length);break}case"p":case"P":case"d":case"D":case"n":case"N":case"=":case"h":case"H":case"g":case"G":case"x":case"z":case"F":break;case"e":h.file=p();break;default:e--,a(`unknown command: \`${m}'`)}o.push(h),c(),!(e<s&&n[e]==="}")&&(e<s&&n[e]==="#"||e<s&&!/[;\n]/.test(n[e])&&a("extra characters after command"))}return i.length&&a("unmatched `{'"),r}function Wt(n){let t=n.args,e=!1,s=!1,r=null,i=!1,o=[],a=[];for(let b=0;b<t.length;b++){let N=t[b];if(N==="--"){a.push(...t.slice(b+1));break}if(N==="-n"||N==="--quiet"||N==="--silent"){e=!0;continue}if(N==="-E"||N==="-r"||N==="--regexp-extended"){s=!0;continue}if(N==="-s"||N==="--separate"){i=!0;continue}if(N==="-e"){o.push(t[++b]??"");continue}if(N.startsWith("--expression=")){o.push(N.slice(13));continue}if(N==="-f"){let y=t[++b];try{o.push(n.fs.readFile(n.sh.cwd,y).replace(/\n$/,""))}catch(x){return n.err(`sed: couldn't open file ${y}: ${P[x.code]||x.message}
`),1}continue}if(N.startsWith("-i")||N.startsWith("--in-place")){r=N.startsWith("-i")?N.slice(2):N.split("=")[1]||"";continue}if(/^-[nEr]+$/.test(N)){for(let y of N.slice(1))y==="n"?e=!0:s=!0;continue}if(/^-[nErs]*i/.test(N)){for(let y of N.slice(1))if(y==="n")e=!0;else if(y==="E"||y==="r")s=!0;else if(y==="s")i=!0;else if(y==="i"){r=N.slice(N.indexOf("i")+1);break}continue}if(/^-./.test(N)&&N!=="-")return n.err(`sed: invalid option -- '${N[1]}'
`),1;if(!o.length&&!a.length&&!t.slice(0,b).some(y=>y==="-e"||y==="-f"||y.startsWith("--expression"))){o.push(N);continue}a.push(N)}if(!o.length)return n.err(`Usage: sed [OPTION]... {script-only-if-no-other-script} [input-file]...
`),1;let c;try{c=Tn(o.join(`
`),s)}catch(b){if(b instanceof We)return n.err(`sed: ${b.message}
`),1;throw b}let l=[],f=(b,N)=>{for(let y of b)if(y.cmd==="{"){let x=l.length;l.push({...y,open:!0}),f(y.body,N+1),l[x].end=l.length}else l.push(y)};f(c,0);let u={};l.forEach((b,N)=>{b.cmd===":"&&(u[b.label]=N)});for(let b of l)if((b.cmd==="b"||b.cmd==="t"||b.cmd==="T")&&b.label&&!(b.label in u))return n.err(`sed: -e expression #1, char 0: can't find label for jump to \`${b.label}'
`),1;let d=0,g=[];if(r!==null){if(!a.length)return n.err(`sed: no input files
`),1;for(let b of a)g.push([b])}else if(i)for(let b of a.length?a:["-"])g.push([b]);else g.push(a.length?a:["-"]);let p=new Map,h=(b,N)=>{if(b==="/dev/stdout"){S.push(N);return}if(b==="/dev/stderr"){n.err(N);return}try{p.has(b)||(n.fs.writeFile(n.sh.cwd,b,"",!1),p.set(b,!0)),n.fs.writeFile(n.sh.cwd,b,N,!0)}catch(y){if(!(y instanceof j))throw y}};for(let b of l)(b.cmd==="w"||b.cmd==="s"&&b.w)&&!p.has(b.file||b.w)&&h(b.file||b.w,"");let m=null,w=0,v=null,$="",S,T=new Map;for(let b of g){let N=[];for(let k of b){if(k==="-"){N.push(n.stdin?n.stdin.readAll():"");continue}try{if(n.fs.get(n.sh.cwd,k).t==="d"){n.err(`sed: couldn't edit ${k}: not a regular file
`),d=4;continue}N.push(n.fs.readFile(n.sh.cwd,k))}catch(C){if(!(C instanceof j))throw C;n.err(`sed: can't read ${k}: ${P[C.code]}
`),d=2}}let y=N.map(k=>k&&!k.endsWith(`
`)?k+`
`:k).join(""),x=N.length?N[N.length-1].endsWith(`
`):!0,M=y===""?[]:y.slice(0,-1).split(`
`);if(r!==null&&!N.length)continue;S=[];let R=0;(r!==null||i)&&(w=0,T.clear());let E=(k,C)=>{if(k.t==="line")return w===k.n;if(k.t==="last")return R>=M.length;if(k.t==="step")return k.step?w>=k.first&&(w-k.first)%k.step===0:w===k.first;if(k.t==="re"){let F=k.last?m:k.re;if(!F)throw new We("no previous regular expression");return m=F,F.lastIndex=0,new RegExp(F.source,F.flags.replace("g","")).test(C)}return!1},O=(k,C,F)=>{if(!k.a1)return!0;let D;if(!k.a2)D=E(k.a1,F);else{let L=T.get(C);L?(D=!0,L.end!==void 0?w>=L.end&&T.delete(C):L.last?R>=M.length&&T.delete(C):E(L.re,F)&&T.delete(C),L.end!==void 0&&w>L.end&&(T.delete(C),D=!1)):E(k.a1,F)?(D=!0,k.a2.t==="line"?k.a2.n>w&&T.set(C,{end:k.a2.n}):k.a2.t==="plus"?k.a2.n>0&&T.set(C,{end:w+k.a2.n}):k.a2.t==="mult"?k.a2.n>0&&w%k.a2.n&&T.set(C,{end:Math.ceil(w/k.a2.n)*k.a2.n}):k.a2.t==="last"?R<M.length&&T.set(C,{last:!0}):T.set(C,{re:k.a2})):D=!1}return k.neg?!D:D},I=null,W=[],V=!1,Z=!0,he=!1,te=k=>S.push(k),je=(k,C)=>{let F=k.last?m:k.re;if(!F)throw new We("no previous regular expression");m=F;let D=new RegExp(F.source,(k.last?F.flags.replace("g","")+(k.reFlags||""):k.reFlags||"")+"g"),L=0,ae="",ke=0,le,It=!1;D.lastIndex=0;let At=-1;for(;!It&&(le=D.exec(C));){if(le[0]===""&&le.index===At){if(D.lastIndex++,D.lastIndex>C.length)break;continue}if(At=le.index+le[0].length,L++,L>=k.nth&&(k.g||L===k.nth)&&(ae+=C.slice(ke,le.index)+Rn(k.rep,le),ke=le.index+le[0].length,k.g||(It=!0)),le[0]===""&&D.lastIndex++,D.lastIndex>C.length)break}return ke===0&&ae===""&&!(L>=k.nth)||L<k.nth?null:ae+C.slice(ke)},Ae=()=>R>=M.length?null:(w++,M[R++]);e:for(;!V;){if(I===null){if(I=Ae(),I===null)break;he=!1}let k=0,C=!1,F=!1;for(;k<l.length;){n.step();let D=l[k];if(D.cmd==="}"){k++;continue}if(D.open){if(!O(D,k,I)){k=D.end;continue}k++;continue}if(D.cmd===":"){k++;continue}if(!O(D,k,I)){k++;continue}switch(D.cmd){case"s":{let L=je(D,I);L!==null&&(I=L,he=!0,D.p&&te(I+`
`),D.w&&h(D.w,I+`
`));break}case"y":I=[...I].map(L=>D.map.get(L)??L).join("");break;case"p":te(I+`
`);break;case"P":te(I.split(`
`)[0]+`
`);break;case"d":C=!0;break;case"D":{let L=I.indexOf(`
`);if(L<0){C=!0;break}I=I.slice(L+1),F=!0;break}case"q":V=!0,v=D.code??0;break;case"Q":V=!0,Z=!1,v=D.code??0;break;case"n":{e||te(I+`
`);for(let ae of W)te(ae);W=[];let L=Ae();if(L===null){I=null,V=!0,Z=!1;break}I=L;break}case"N":{let L=Ae();if(L===null){V=!0;break}I+=`
`+L;break}case"a":W.push(D.text+`
`);break;case"i":te(D.text+`
`);break;case"c":{let L=T.get(k);(!D.a2||!L||D.neg)&&te(D.text+`
`),C=!0;break}case"=":te(w+`
`);break;case"l":te(I.replace(/\\/g,"\\\\").replace(/\t/g,"\\t").replace(/\n/g,"\\n")+`$
`);break;case"r":try{let L=n.fs.readFile(n.sh.cwd,D.file);W.push(L.endsWith(`
`)||!L?L:L+`
`)}catch(L){if(!(L instanceof j))throw L}break;case"R":break;case"w":h(D.file,I+`
`);break;case"W":h(D.file,I.split(`
`)[0]+`
`);break;case"h":$=I;break;case"H":$+=`
`+I;break;case"g":I=$;break;case"G":I+=`
`+$;break;case"x":{let L=I;I=$,$=L;break}case"z":I="";break;case"F":te((b[0]||"-")+`
`);break;case"e":break;case"b":k=D.label?u[D.label]:l.length;continue;case"t":if(he){he=!1,k=D.label?u[D.label]:l.length;continue}break;case"T":if(!he){k=D.label?u[D.label]:l.length;continue}he=!1;break}if(C||V||F||I===null)break;k++}I!==null&&!C&&(!V||Z)&&!e&&te(I+`
`);for(let D of W)te(D);if(W=[],F&&!C)continue e;if(I=null,V)break}let ye=S.join("");if(!x&&ye.endsWith(`
`)&&M.length&&R>=M.length&&(ye=ye.slice(0,-1)),r!==null)try{r&&n.fs.writeFile(n.sh.cwd,b[0]+r,N[0],!1),n.fs.writeFile(n.sh.cwd,b[0],ye,!1)}catch(k){if(!(k instanceof j))throw k;n.err(`sed: couldn't open temporary file ${b[0]}: ${P[k.code]}
`),d=4}else n.out(ye);if(V&&r===null)break}return v!==null?v:d}function Rn(n,t){let e="",s=null,r=null,i=o=>{for(let a of o){let c=a;r?(c=r==="u"?c.toUpperCase():c.toLowerCase(),r=null):s&&(c=s==="U"?c.toUpperCase():c.toLowerCase()),e+=c}};for(let o=0;o<n.length;o++){let a=n[o];if(a==="\\"&&o+1<n.length){let c=n[++o];if(/\d/.test(c)){i(t[+c]??"");continue}if(c==="n"){e+=`
`;continue}if(c==="t"){e+="	";continue}if(c==="&"){i("&");continue}if(c==="U"||c==="L"){s=c;continue}if(c==="E"){s=null;continue}if(c==="u"||c==="l"){r=c;continue}i(c);continue}if(a==="&"){i(t[0]);continue}i(a)}return e}function Ce(n,t){let e=n.toLowerCase(),s=t.toLowerCase();if(e<s)return-1;if(e>s)return 1;if(n===t)return 0;for(let r=0;r<Math.min(n.length,t.length);r++)if(n[r]!==t[r])return n[r]===n[r].toLowerCase()?-1:1;return n.length-t.length}function Pt(n){return n.replace(/^\.+/,"")}function xe(n,t){return Ce(Pt(n),Pt(t))||Ce(n,t)}function q(n,t,{stopAtNonOpt:e=!1,numericDash:s=null}={}){let r={},i=[],o=n.args,a=0;for(;a<o.length;a++){let c=o[a];if(c==="--"){a++;break}if(c.startsWith("--")&&c.length>2){let[l,f]=c.slice(2).split(/=(.*)/s),u=t.long&&t.long[l];if(!u)return n.error(`unrecognized option '${c}'`),n.err(`Try '${n.name} --help' for more information.
`),null;u.endsWith(":")?r[u[0]]=f!==void 0?f:o[++a]:r[u]=!0;continue}if(c[0]==="-"&&c.length>1){if(s&&/^-\d+$/.test(c)){r[s]=c.slice(1);continue}for(let l=1;l<c.length;l++){let f=c[l];if((t.vals||"").includes(f)){let u=l+1<c.length?c.slice(l+1):o[++a];if(u===void 0)return n.error(`option requires an argument -- '${f}'`),n.err(`Try '${n.name} --help' for more information.
`),null;t.multi&&t.multi.includes(f)?(r[f]=r[f]||[]).push(u):r[f]=u;break}if(!(t.flags||"").includes(f))return n.error(`invalid option -- '${f}'`),n.err(`Try '${n.name} --help' for more information.
`),null;r[f]=!0}continue}if(e)break;i.push(c)}return i.push(...o.slice(a)),{f:r,rest:i}}var Fn={head:n=>`cannot open '${n}' for reading: `,tail:n=>`cannot open '${n}' for reading: `,sort:n=>`cannot read: ${n}: `,uniq:n=>`${n}: `};function Y(n,t,e){let s=0;t.length||(t=["-"]);for(let r of t){if(r==="-"){e(n.stdin?n.stdin.readAll():"","-");continue}try{e(jn(n,r),r)}catch(i){if(!(i instanceof j))throw i;let o=Fn[n.name];n.error(o?o(r)+P[i.code]:`${r}: ${P[i.code]}`),s=1}}return s}function jn(n,t){return t==="/dev/null"?"":t==="/dev/stdin"?n.stdin?n.stdin.readAll():"":n.fs.readFile(n.sh.cwd,t)}var X=n=>{if(n==="")return[];let t=n.split(`
`);return t[t.length-1]===""&&t.pop(),t},ge=n=>`\u2018${n}\u2019`,z=n=>`'${n}'`;function me(n){let t=n.mode,e=n.t==="d"?"d":n.t==="l"?"l":"-",s="rwxrwxrwx";for(let r=0;r<9;r++)e+=t&1<<8-r?s[r]:"-";return t&512&&(e=e.slice(0,9)+(t&1?"t":"T")),e}var Ut=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Dn(n,t){let e=new Date(n.timeOf(t).getTime()+198e5);return`${Ut[e.getUTCMonth()]} ${String(e.getUTCDate()).padStart(2," ")} ${String(e.getUTCHours()).padStart(2,"0")}:${String(e.getUTCMinutes()).padStart(2,"0")}`}var _e=n=>n.t==="d"?4096:re(n.data),et=n=>n.t==="d"?4:n.t==="l"?0:Math.ceil(_e(n)/4096)*4;function re(n){let t=0;for(let e of n){let s=e.codePointAt(0);t+=s<128?1:s<2048?2:s<65536?3:4}return t}function mt(n){if(n<1024)return String(n);let t=["K","M","G","T"],e=n,s=-1;do e/=1024,s++;while(e>=1024&&s<3);return(e<10?(Math.ceil(e*10)/10).toFixed(1):String(Math.ceil(e)))+t[s]}var we={},A=we;A.ls=n=>{let t=q(n,{flags:"laA1RrtSdhFiUsGgonpX",long:{all:"a","almost-all":"A",recursive:"R",reverse:"r","human-readable":"h",directory:"d",classify:"F",color:"G"}});if(!t)return 2;let{f:e}=t,s=n.fs,r=n.sh.cwd,i=0,o=e.l||e.g||e.o||e.n,a=e.a,c=e.A,l=(b,N)=>{let y=N.map(x=>({nm:x,n:x==="."||x===".."?b:b.c.get(x)}));return e.U||(y.sort((x,M)=>xe(x.nm,M.nm)),e.t&&y.sort((x,M)=>M.n.mt-x.n.mt),e.S&&y.sort((x,M)=>_e(M.n)-_e(x.n)),e.r&&y.reverse()),y},f=b=>e.F||e.p?b.t==="d"?"/":b.t==="l"?e.F?"@":"":e.F&&s.can(b,1)?"*":"":"",u=b=>e.i?String(b.n.ino||0):"",d=(b,N)=>{let y=Math.max(0,...b.map(O=>u(O).length)),x=O=>e.i?u(O).padStart(y)+" ":"";if(!o){if(e.s){let O=Math.max(0,...b.map(I=>String(et(I.n)).length));return(N?`total ${b.reduce((I,W)=>I+et(W.n),0)}
`:"")+b.map(I=>x(I)+String(et(I.n)).padStart(O)+" "+I.nm+f(I.n)+`
`).join("")}return b.map(O=>x(O)+O.nm+f(O.n)+`
`).join("")}let M=b.map(O=>{let I=O.n.t==="d"?2+[...O.n.c.values()].filter(W=>W.t==="d").length:O.n.t==="l"?1:O.n.nlink||1;return[me(O.n),String(I),e.n?O.n.owner===U?"1000":"0":O.n.owner===U?U:"root",e.n?O.n.owner===U?"1000":"0":O.n.owner===U?U:"root",e.h?mt(_e(O.n)):String(_e(O.n)),Dn(s,O.n),O.nm+f(O.n)+(O.n.t==="l"?" -> "+O.n.target:"")]}),R=[0,1,2,3,4].map(O=>Math.max(0,...M.map(I=>I[O].length))),E="";if(N){let O=b.reduce((I,W)=>I+et(W.n),0);E+=`total ${e.h?mt(O*1024):O}
`}for(let O of M){let I=[(e.i?x(b[M.indexOf(O)]):"")+O[0],O[1].padStart(R[1])];e.g||I.push(O[2].padEnd(R[2])),e.o||I.push(O[3].padEnd(R[3])),I.push(O[4].padStart(R[4]),O[5],O[6]),E+=I.join(" ")+`
`}return E},g=(b,N)=>{let y=[...b.c.keys()].filter(M=>a||c||M[0]!==".");a&&(y=[".","..",...y]);let x=l(b,y);if(a){let M=s.tryGet(r,(N==="/"?"":N)+"/..")||b;for(let R of x)R.nm===".."&&(R.n=M)}return x},p=t.rest.length?t.rest:["."],h=[],m=[];for(let b of p){let N;try{if(N=s.get(r,b,!0),N.t==="l"&&(!(o||e.d||e.F)||b.endsWith("/"))){let y=s.tryGet(r,b);y&&(N=y)}}catch(y){if(!(y instanceof j))throw y;n.err(`ls: cannot access ${z(b)}: ${P[y.code]}
`),i=2;continue}N.t==="d"&&!e.d?m.push({nm:b,n:N}):h.push({nm:b,n:N})}let w="",v=e.U?h:h.sort((b,N)=>xe(b.nm,N.nm));v.length&&(w+=d(v,!1));let $=p.length>1||e.R,S=e.U?m:m.sort((b,N)=>xe(b.nm,N.nm)),T=(b,N)=>{if(!s.can(b.n,4)){n.err(`ls: cannot open directory ${z(b.nm)}: Permission denied
`),i=2;return}$&&(w+=(N&&!v.length?"":`
`)+b.nm+`:
`);let y=g(b.n,b.nm);if(w+=d(y,!0),e.R)for(let x of y)x.n.t==="d"&&x.nm!=="."&&x.nm!==".."&&(n.step(),T({nm:(b.nm==="/"?"":b.nm)+"/"+x.nm,n:x.n},!1))};return S.forEach((b,N)=>T(b,N===0)),n.out(w),i};A.dir=A.ls;A.ll=n=>A.ls({...n,args:["-l",...n.args]});A.cat=n=>{let t=q(n,{flags:"nbsEAeTvtu",long:{number:"n","number-nonblank":"b","squeeze-blank":"s","show-ends":"E"}});if(!t)return 1;let{f:e}=t,s=0,r=!1;return Y(n,t.rest,(o,a)=>{if(a!=="-"){let u=n.fs.tryGet(n.sh.cwd,a)}if(!e.n&&!e.b&&!e.s&&!e.E&&!e.A&&!e.T){n.out(o);return}let c=o.split(`
`),l=o.endsWith(`
`);l&&c.pop();let f="";c.forEach((u,d)=>{let g=u==="";if(e.s&&g&&r)return;r=g;let p="";(e.b?!g:e.n)&&(p=String(++s).padStart(6)+"	"),(e.T||e.A)&&(u=u.replace(/\t/g,"^I")),f+=p+u+((e.E||e.A)&&(d<c.length-1||l)?"$":"")+(d<c.length-1||l?`
`:"")}),n.out(f)})};A.tac=n=>Y(n,n.args,t=>{let e=X(t);n.out(e.reverse().map(s=>s+`
`).join(""))});A.more=A.less=n=>Y(n,n.args.filter(t=>t[0]!=="-"),t=>n.out(t));A.nl=n=>{let t=q(n,{flags:"",vals:"bwsv"});if(!t)return 1;let e=t.f.b||"t",s=parseInt(t.f.w||"6",10),r=t.f.s??"	",i=parseInt(t.f.v||"1",10);return Y(n,t.rest,o=>{n.out(X(o).map(a=>e==="a"||a!==""?String(i++).padStart(s)+r+a+`
`:" ".repeat(s+r.length)+`
`).join(""))})};A.head=n=>Bt(n,!0);A.tail=n=>Bt(n,!1);function Bt(n,t){let e=n.args.map((p,h)=>h&&/^-[nc]$/.test(n.args[h-1])?p:/^-\d+$/.test(p)?"-n"+p.slice(1):/^\+\d+$/.test(p)&&!t?"-n"+p:p),s=q({...n,args:e},{flags:"qvfF",vals:"nc",long:{lines:"n:",bytes:"c:",quiet:"q",verbose:"v",follow:"f"}});if(!s)return 1;let{f:r}=s,i=r.n??"10",o=r.c,a=s.rest,c=a.length>1&&!r.q||r.v,l=!0,f=o??i,u=/^([+-]?)(\d+)$/.exec(f);if(!u)return n.error(`invalid number of ${o!==void 0?"bytes":"lines"}: ${ge(f)}`),1;let d=parseInt(u[2],10),g=u[1];return Y(n,a,(p,h)=>{if(c&&n.out((l?"":`
`)+`==> ${h==="-"?"standard input":h} <==
`),l=!1,o!==void 0){t?n.out(g==="-"?p.slice(0,Math.max(0,p.length-d)):p.slice(0,d)):n.out(g==="+"?p.slice(Math.max(0,d-1)):p.slice(Math.max(0,p.length-d)));return}let m=p.split(`
`),w=p.endsWith(`
`);w&&m.pop();let v;t?v=g==="-"?m.slice(0,Math.max(0,m.length-d)):m.slice(0,d):v=g==="+"?m.slice(Math.max(0,d-1)):d===0?[]:m.slice(-d);let $=v.length&&(t?g==="-"?!1:v.length===m.length:!0),S=v.join(`
`);v.length&&(S+=$&&!w?"":`
`),n.out(S)})}A.wc=n=>{let t=q(n,{flags:"lwcmL",long:{lines:"l",words:"w",bytes:"c",chars:"m","max-line-length":"L"}});if(!t)return 1;let{l:e,w:s,c:r,m:i,L:o}=t.f;!e&&!s&&!r&&!i&&!o&&(e=s=r=!0);let a=[],c=!1,l=0,f=Y(n,t.rest,(g,p)=>{p==="-"&&!(n.stdin&&n.stdin.isFile)&&(c=!0),l+=re(g);let h=[];e&&h.push((g.match(/\n/g)||[]).length),s&&h.push(g.split(/[ \t\n\r\f\v]+/).filter(Boolean).length),i&&h.push([...g].length),r&&h.push(re(g)),o&&h.push(Math.max(0,...g.split(`
`).map(m=>m.replace(/\t/g,"        ").length))),a.push([h,p==="-"?t.rest.length?"-":"":p])});if(a.length>1){let g=a[0][0].map((p,h)=>a.reduce((m,w)=>m+w[0][h],0));a.push([g,"total"])}let u=a.length?a[0][0].length:0,d=1;return u===1&&a.length===1||(c?d=7:d=Math.max(1,String(l).length)),n.out(a.map(([g,p])=>g.map(h=>String(h).padStart(d)).join(" ")+(p?" "+p:"")+`
`).join("")),f};A.mkdir=n=>{let t=q(n,{flags:"pv",vals:"m",long:{parents:"p",verbose:"v",mode:"m:"}});if(!t)return 1;if(!t.rest.length)return n.error("missing operand"),n.err(`Try 'mkdir --help' for more information.
`),1;let e=0;for(let s of t.rest)try{if(t.f.p){let r=n.fs.norm(n.sh.cwd,s),i="";for(let o of r){i+="/"+o;let a=n.fs.tryGet("/",i);if(a){if(a.t!=="d")throw new j("EEXIST",i);continue}n.fs.mkdir("/",i),t.f.v&&n.out(`mkdir: created directory ${z(s.startsWith("/")?i:zn(n,i,s))}
`)}}else{let r=n.fs.mkdir(n.sh.cwd,s);t.f.m&&(r.mode=parseInt(t.f.m,8)),t.f.v&&n.out(`mkdir: created directory ${z(s)}
`)}}catch(r){if(!(r instanceof j))throw r;n.err(`mkdir: cannot create directory ${ge(s)}: ${P[r.code]}
`),e=1}return e};function zn(n,t,e){let s=n.fs.abs(n.sh.cwd,"."),r=s==="/"?"/":s+"/";return t.startsWith(r)?t.slice(r.length):t}A.rmdir=n=>{let t=q(n,{flags:"pv",long:{parents:"p",verbose:"v"}});if(!t)return 1;if(!t.rest.length)return n.error("missing operand"),1;let e=0;for(let s of t.rest){let r=[s];if(t.f.p){let i=s.replace(/\/+$/,"");for(;i.includes("/");)i=i.slice(0,i.lastIndexOf("/")),i&&r.push(i)}for(let i of r)try{let o=n.fs.get(n.sh.cwd,i);if(o.t!=="d")throw new j("ENOTDIR",i);if(o.c.size)throw new j("ENOTEMPTY",i);n.fs.unlink(n.sh.cwd,i),t.f.v&&n.out(`rmdir: removing directory, ${z(i)}
`)}catch(o){if(!(o instanceof j))throw o;n.err(`rmdir: failed to remove ${z(i)}: ${P[o.code]}
`),e=1;break}}return e};A.touch=n=>{let t=q(n,{flags:"acm",vals:"dtr"});if(!t)return 1;if(!t.rest.length)return n.error("missing file operand"),n.err(`Try 'touch --help' for more information.
`),1;let e=0;for(let s of t.rest)try{let r=n.fs.tryGet(n.sh.cwd,s);if(r){r.mt=n.fs.tick();continue}if(t.f.c)continue;n.fs.openWrite(n.sh.cwd,s,!0)}catch(r){if(!(r instanceof j))throw r;n.err(`touch: cannot touch ${z(s)}: ${P[r.code]}
`),e=1}return e};A.rm=n=>{let t=q(n,{flags:"rRfivd",long:{recursive:"r",force:"f",verbose:"v",interactive:"i",dir:"d"}});if(!t)return 1;let{f:e}=t;if(!t.rest.length)return e.f?0:(n.error("missing operand"),n.err(`Try 'rm --help' for more information.
`),1);let s=0,r=e.r||e.R,i=(o,a)=>{if(e.v)if(a.t==="d"){for(let[c,l]of a.c)i(o+"/"+c,l);n.out(`removed directory ${z(o)}
`)}else n.out(`removed ${z(o)}
`)};for(let o of t.rest){let a=o.replace(/\/+$/,"").split("/").pop();if(a==="."||a===".."){n.err(`rm: refusing to remove '.' or '..' directory: skipping ${z(o)}
`),s=1;continue}let c;try{c=n.fs.get(n.sh.cwd,o,!o.endsWith("/"))}catch(l){if(!(l instanceof j))throw l;e.f||(n.err(`rm: cannot remove ${z(o)}: ${P[l.code]}
`),s=1);continue}if(n.fs.abs(n.sh.cwd,o)==="/"){n.err(`rm: it is dangerous to operate recursively on '/'
rm: use --no-preserve-root to override this failsafe
`),s=1;continue}if(c.t==="d"&&!r){if(e.d&&!c.c.size){n.fs.unlink(n.sh.cwd,o),e.v&&n.out(`removed directory ${z(o)}
`);continue}n.err(`rm: cannot remove ${z(o)}: Is a directory
`),s=1;continue}try{let l=n.sh.cwd,f=n.fs.abs(l,o);n.fs.unlink(n.sh.cwd,o),i(o,c),l===f||l.startsWith(f+"/")}catch(l){if(!(l instanceof j))throw l;n.err(`rm: cannot remove ${z(o)}: ${P[l.code]}
`),s=1}}return s};function Gt(n,t){let e=q(n,{flags:t?"fivnTbu":"rRfivnpaTbuPdlsx",vals:"t",long:{recursive:"r",force:"f",verbose:"v","no-clobber":"n",interactive:"i","target-directory":"t:"}});if(!e)return 1;let{f:s}=e,r=t?"mv":"cp",i=e.rest,o;if(s.t)o=s.t;else{if(i.length<2)return n.error(i.length?`missing destination file operand after ${z(i[0])}`:"missing file operand"),n.err(`Try '${r} --help' for more information.
`),1;o=i[i.length-1],i=i.slice(0,-1)}let a=n.fs,c=n.sh.cwd,l=a.tryGet(c,o),f=l&&l.t==="d";if(i.length>1&&!f)return n.error(`target ${z(o)}: ${l?"Not a directory":"No such file or directory"}`),1;let u=0;for(let d of i){let g;try{g=a.get(c,d,t&&!d.endsWith("/"))}catch($){if(!($ instanceof j))throw $;n.err(`${r}: cannot stat ${z(d)}: ${P[$.code]}
`),u=1;continue}if(g.t==="d"&&!t&&!(s.r||s.R||s.a)){n.err(`cp: -r not specified; omitting directory ${z(d)}
`),u=1;continue}let p=d.replace(/\/+$/,"").split("/").pop(),h=f?o.replace(/\/+$/,"")+"/"+p:o,m=a.abs(c,d),w=a.abs(c,h);if(m===w){n.err(t?`mv: ${z(d)} and ${z(h)} are the same file
`:`cp: ${z(d)} and ${z(h)} are the same file
`),u=1;continue}if(g.t==="d"&&(w+"/").startsWith(m+"/")){n.err(t?`mv: cannot move ${z(d)} to a subdirectory of itself, ${z(h)}
`:`cp: cannot copy a directory, ${z(d)}, into itself, ${z(h)}
`),u=1;continue}let v=a.tryGet(c,h);if(!(v&&s.n))try{if(v){if(v.t==="d"&&g.t!=="d"){n.err(`${r}: cannot overwrite directory ${z(h)} with non-directory
`),u=1;continue}if(v.t!=="d"&&g.t==="d"){n.err(`${r}: cannot overwrite non-directory ${z(h)} with directory ${z(d)}
`),u=1;continue}if(v.t==="d"&&g.t==="d")if(t){if(v.c.size){n.err(`mv: cannot move ${z(d)} to ${z(h)}: Directory not empty
`),u=1;continue}a.unlink(c,h)}else{_t(a,g,v),s.v&&n.out(`${z(d)} -> ${z(h)}
`);continue}}let[$,S]=a.parentOf(c,h);if(!a.can($,2))throw new j("EACCES",h);if(t)a.unlink(c,d),a.count+=a.size(g),v&&v.t!=="d"&&(a.count-=1),$.c.set(S,g),$.mt=a.tick();else if(v&&v.t==="f"){if(!a.can(v,2))throw new j("EACCES",h);v.data=g.data,v.mt=a.tick()}else{let T=a.clone(g);!(s.p||s.a)&&T.t==="f"&&(T.mode=g.mode),$.c.set(S,T),$.mt=T.mt}s.v&&n.out(t?`renamed ${z(d)} -> ${z(h)}
`:`${z(d)} -> ${z(h)}
`)}catch($){if(!($ instanceof j))throw $;n.err(`${r}: cannot ${t?"move":"create regular file"} ${t?z(d)+" to "+z(h):z(h)}: ${P[$.code]}
`),u=1}}return u}function _t(n,t,e){for(let[s,r]of t.c){let i=e.c.get(s);i&&i.t==="d"&&r.t==="d"?_t(n,r,i):i&&i.t==="f"&&r.t==="f"?(i.data=r.data,i.mt=n.tick()):i||e.c.set(s,n.clone(r))}}A.cp=n=>Gt(n,!1);A.mv=n=>Gt(n,!0);A.ln=n=>{let t=q(n,{flags:"sfvnrTiLP",vals:"t",long:{symbolic:"s",force:"f",verbose:"v","target-directory":"t:"}});if(!t)return 1;let{f:e}=t,s=n.fs,r=n.sh.cwd,i=t.rest,o;if(e.t)o=e.t;else if(i.length===1)o=".";else if(i.length)o=i[i.length-1],i=i.slice(0,-1);else return n.error("missing file operand"),n.err(`Try 'ln --help' for more information.
`),1;let a=s.tryGet(r,o),c=a&&a.t==="d"&&!(e.n&&s.tryLget(r,o)&&s.tryLget(r,o).t==="l");if(i.length>1&&!c)return n.error(`target ${z(o)} is not a directory`),1;let l=0;for(let f of i){let u=f.replace(/\/+$/,"").split("/").pop(),d=c?o.replace(/\/+$/,"")+"/"+u:o;try{if(!e.s){let p=s.tryGet(r,f);if(!p){n.error(`failed to access ${z(f)}: No such file or directory`),l=1;continue}if(p.t==="d"){n.error(`${f}: hard link not allowed for directory`),l=1;continue}}let g=s.tryLget(r,d);if(g){if(!e.f){n.error(`failed to create ${e.s?"symbolic":"hard"} link ${z(d)}: File exists`),l=1;continue}if(g.t==="d"){n.error(`${z(d)}: cannot overwrite directory`),l=1;continue}if(!e.s&&g===s.tryGet(r,f)){n.error(`${z(f)} and ${z(d)} are the same file`),l=1;continue}s.unlink(r,d)}e.s?s.symlink(f,r,d):s.link(r,f,d),e.v&&n.out(`${z(d)} -> ${z(f)}
`)}catch(g){if(!(g instanceof j))throw g;n.error(`failed to create ${e.s?"symbolic":"hard"} link ${z(d)}: ${P[g.code]}`),l=1}}return l};A.chmod=n=>{let t={f:{}},e=[];for(let o of n.args){if(!e.length&&/^-[Rvcf]+$/.test(o)){for(let a of o.slice(1))t.f[a]=!0;continue}if(o==="--recursive"){t.f.R=!0;continue}if(o==="--verbose"){t.f.v=!0;continue}e.push(o)}if(e.length<2)return n.error(e.length?`missing operand after ${z(e[0])}`:"missing operand"),n.err(`Try 'chmod --help' for more information.
`),1;let s=e[0],r=o=>{if(/^[0-7]{1,4}$/.test(s))return o.mode=parseInt(s,8)|(o.t==="d"&&s.length<4?o.mode&3584&0:0),!0;let a=o.mode;for(let c of s.split(",")){let l=/^([ugoa]*)([-+=])([rwxXst]*)$/.exec(c);if(!l)return!1;let f=l[1]||"a";f.includes("a")&&(f="ugo");let u=0;for(let p of l[3]){let h=p==="r"?4:p==="w"?2:p==="x"||p==="X"&&(o.t==="d"||a&73)?1:0;u|=h}let d=0;for(let p of f)d|=u<<(p==="u"?6:p==="g"?3:0);let g=l[1]?-1:-19;if(l[2]==="+")a|=d&g;else if(l[2]==="-")a&=~(d&g);else{let p=0;for(let h of f)p|=7<<(h==="u"?6:h==="g"?3:0);a=a&~p|d&g}}return o.mode=a,!0},i=0;for(let o of e.slice(1)){let a;try{a=n.fs.get(n.sh.cwd,o)}catch(l){if(!(l instanceof j))throw l;n.err(`chmod: cannot access ${z(o)}: ${P[l.code]}
`),i=1;continue}if(a.owner!==U){n.err(`chmod: changing permissions of ${z(o)}: Operation not permitted
`),i=1;continue}let c=l=>{let f=l.mode;if(!r(l))return!1;if(t.f.v&&n.out(`mode of ${z(o)} changed from ${f.toString(8).padStart(4,"0")} to ${l.mode.toString(8).padStart(4,"0")}
`),t.f.R&&l.t==="d")for(let u of l.c.values())c(u);return!0};if(!c(a))return n.error(`invalid mode: ${ge(s)}`),n.err(`Try 'chmod --help' for more information.
`),1;a.mt=a.mt}return i};A.chown=A.chgrp=n=>(n.error(`changing ownership of ${z(n.args[n.args.length-1]||"")}: Operation not permitted`),1);A.sudo=n=>(n.err(`student is not in the sudoers file.  This incident will be reported.
`),1);A.grep=n=>vt(n,null);A.egrep=n=>vt(n,"E");A.fgrep=n=>vt(n,"F");function vt(n,t){let e=q(n,{flags:"EFGivcnlLhHrRwxoqsIzZab",vals:"emABCf",multi:"e",long:{"ignore-case":"i","invert-match":"v",count:"c","line-number":"n","files-with-matches":"l","files-without-match":"L",recursive:"r","word-regexp":"w","line-regexp":"x","only-matching":"o",quiet:"q",silent:"q","no-filename":"h","with-filename":"H","extended-regexp":"E","fixed-strings":"F",regexp:"e:","max-count":"m:","after-context":"A:","before-context":"B:",context:"C:",include:"I:",color:"z",colour:"z"}});if(!e)return 2;let s=e.f,r=e.rest,i=s.e?[...s.e]:null;if(!i){if(!r.length)return n.err(`Usage: grep [OPTION]... PATTERNS [FILE]...
Try 'grep --help' for more information.
`),2;i=[r[0]],r=r.slice(1)}i=i.flatMap($=>$.split(`
`));let o=t||(s.F?"F":s.E?"E":"G"),a;try{a=i.map($=>{let S=o==="F"?ve($):$e($,{ere:o==="E"}).source;return s.w&&(S="(?<![A-Za-z0-9_])(?:"+S+")(?![A-Za-z0-9_])"),s.x&&(S="^(?:"+S+")$"),new RegExp(S,"g"+(s.i?"i":""))})}catch($){return n.err(`grep: ${$.message}
`),2}let c=s.r||s.R,l=r;!l.length&&c&&(l=["."]);let f=[],u=0,d=($,S)=>{let T;try{T=n.fs.get(n.sh.cwd,$)}catch(b){if(!(b instanceof j))throw b;s.s||n.err(`grep: ${$}: ${P[b.code]}
`),u=2;return}if(T.t==="d"){if(!c){s.s||n.err(`grep: ${$}: Is a directory
`),u=u||2;return}for(let b of[...T.c.keys()].sort(xe))n.step(),d(($==="."&&S&&!r.length?"":$.replace(/\/$/,"")+"/")+b,!1);return}if(!(s.I&&typeof s.I=="string"&&!Ue(s.I).test($.split("/").pop())))try{f.push([$,n.fs.readFile(n.sh.cwd,$)])}catch(b){if(!(b instanceof j))throw b;s.s||n.err(`grep: ${$}: ${P[b.code]}
`),u=2}};if(!l.length)f.push(["(standard input)",n.stdin?n.stdin.readAll():""]);else for(let $ of l)$==="-"?f.push(["(standard input)",n.stdin?n.stdin.readAll():""]):d($,!0);let g=s.h?!1:s.H||f.length>1||c,p=!1,h=parseInt(s.A??s.C??"0",10),m=parseInt(s.B??s.C??"0",10),w=s.m!==void 0?parseInt(s.m,10):1/0,v="";for(let[$,S]of f){let T=X(S),b=0,N=-1,y=0,x=!1,M=(R,E)=>(g?$+E:"")+(s.n?R+1+E:"");for(let R=0;R<T.length&&!(b>=w);R++){let E=T[R],O=!1;for(let I of a)if(I.lastIndex=0,I.test(E)){O=!0;break}if(s.v&&(O=!O),O){if(b++,p=!0,s.q)return 0;if(s.l||s.L||s.c)continue;if(s.o&&!s.v){let I=[];for(let V of a){V.lastIndex=0;let Z;for(;Z=V.exec(E);){if(Z[0]===""){V.lastIndex++;continue}I.push([Z.index,Z[0]])}}I.sort((V,Z)=>V[0]-Z[0]);let W=-1;for(let[V,Z]of I)V<W||(v+=M(R,":")+Z+`
`,W=V+Z.length);continue}(h||m)&&x&&R-m>N+1&&(v+=`--
`);for(let I=Math.max(N+1,R-m);I<R;I++)v+=M(I,"-")+T[I]+`
`;v+=M(R,":")+E+`
`,N=R,y=h,x=!0}else y>0&&!s.l&&!s.c&&!s.L&&!s.o&&(v+=M(R,"-")+E+`
`,N=R,y--)}s.c&&(v+=(g?$+":":"")+b+`
`),s.l&&b&&(v+=$+`
`),s.L&&!b&&(v+=$+`
`)}return n.out(v),u&&!p?2:s.L?v?0:1:p?u&&!s.q?2:0:u||1}A.sort=n=>{let t=q(n,{flags:"nrufbdhMVgcCsR",vals:"ktoS",multi:"k",long:{numeric:"n","numeric-sort":"n",reverse:"r",unique:"u","ignore-case":"f","human-numeric-sort":"h",key:"k:","field-separator":"t:",output:"o:",check:"c","version-sort":"V","general-numeric-sort":"g","month-sort":"M",stable:"s"}});if(!t)return 2;let e=t.f,s=[];if(Y(n,t.rest,$=>{s.push(...X($))}))return 2;let i=e.t,o=$=>{if(i!==void 0)return $.split(i);let S=[],T=/[ \t]*[^ \t]+/g,b;for(;b=T.exec($);)S.push(b[0]);return S.length?S:[""]},a=$=>{let S=/^\s*([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)/.exec($);return S?(e.g,parseFloat(S[1])):0},c=$=>{let S=/^\s*(-?\d+(?:\.\d*)?|-?\.\d+)/.exec($);return S?parseFloat(S[1]):0},l=$=>{let S=/^\s*(-?\d+(?:\.\d+)?)([KMGTPE]?)/i.exec($);return S?parseFloat(S[1])*Math.pow(1024," KMGTPE".indexOf((S[2]||" ").toUpperCase())):0},f=$=>Ut.findIndex(T=>$.trim().toLowerCase().startsWith(T.toLowerCase()))+1,u=($,S)=>{let T=$.match(/\d+|\D+/g)||[],b=S.match(/\d+|\D+/g)||[];for(let N=0;N<Math.max(T.length,b.length);N++){let y=T[N]??"",x=b[N]??"";if(/^\d/.test(y)&&/^\d/.test(x)){if(+y!=+x)return+y-+x}else if(y!==x)return y<x?-1:1}return 0},d=(e.k||[]).map($=>{let S=/^(\d+)(?:\.(\d+))?([bdfghinMrRV]*)(?:,(\d+)(?:\.(\d+))?([bdfghinMrRV]*))?$/.exec($);if(!S)throw new Error("bad key");let T=(S[3]||"")+(S[6]||"");return{f1:+S[1],c1:S[2]?+S[2]:1,f2:S[4]?+S[4]:null,c2:S[5]?+S[5]:0,mods:T}}),g={n:e.n,r:e.r,f:e.f,b:e.b,h:e.h,g:e.g,M:e.M,V:e.V},p=($,S)=>{let T=o($);if(S.f1>T.length)return"";let b=T.slice(0,S.f1-1).join(i??"").length+(i!==void 0&&S.f1>1?1:0),N=T[S.f1-1]||"",y=b;if(S.mods.includes("b")||g.b){let M=N.length-N.replace(/^[ \t]+/,"").length;y+=M}y+=S.c1-1;let x;if(S.f2===null)x=$.length;else if(x=T.slice(0,S.f2).join(i??"").length,S.c2){let R=T.slice(0,S.f2-1).join(i??"").length+(i!==void 0&&S.f2>1?1:0);x=Math.min(x,R+S.c2)}return $.slice(y,Math.max(y,x))},h=($,S,T)=>{let b=$,N=S;T.b&&(b=b.replace(/^[ \t]+/,""),N=N.replace(/^[ \t]+/,""));let y;return T.n?y=c(b)-c(N):T.g?y=a(b)-a(N):T.h?y=l(b)-l(N):T.M?y=f(b)-f(N):T.V?y=u(b,N):T.f?y=Ce(b.toUpperCase(),N.toUpperCase())||0:y=Ce(b,N),y},m=($,S)=>Ce($,S)||($<S?-1:$>S?1:0),w=($,S)=>{for(let b of d){let N=b.mods?{n:b.mods.includes("n"),r:b.mods.includes("r"),f:b.mods.includes("f"),b:b.mods.includes("b"),h:b.mods.includes("h"),g:b.mods.includes("g"),M:b.mods.includes("M"),V:b.mods.includes("V")}:g,y=h(p($,b),p(S,b),N);if(y)return(b.mods?N.r:g.r)?-y:y}if(!d.length){let b=h($,S,g);if(b)return g.r?-b:b}if(e.u||e.s)return 0;let T=m($,S);return g.r?-T:T};if(e.c||e.C){for(let $=1;$<s.length;$++)if(w(s[$-1],s[$])>0||e.u&&w(s[$-1],s[$])===0)return e.c&&n.err(`sort: ${t.rest[0]||"-"}:${$+1}: disorder: ${s[$]}
`),1;return 0}if(s=s.map(($,S)=>[$,S]).sort(($,S)=>w($[0],S[0])||$[1]-S[1]).map($=>$[0]),e.u){let $=[];for(let S of s)(!$.length||w($[$.length-1],S)!==0)&&$.push(S);s=$}let v=s.map($=>$+`
`).join("");if(e.o){try{n.fs.writeFile(n.sh.cwd,e.o,v,!1)}catch($){return n.fsErr(e.o,$,`open failed: ${e.o}: `),2}return 0}return n.out(v),0};A.uniq=n=>{let t=q(n,{flags:"cduiDu",vals:"fsw",long:{count:"c",repeated:"d",unique:"u","ignore-case":"i","skip-fields":"f:","skip-chars":"s:"}});if(!t)return 1;let e=t.f,[s,r]=t.rest,i="";if(Y(n,s?[s]:[],u=>{i=u}))return 1;let a=u=>{let d=u;return e.f&&(d=d.split(/[ \t]+/).slice(+e.f).join(" ")),e.s&&(d=d.slice(+e.s)),e.w&&(d=d.slice(0,+e.w)),e.i?d.toLowerCase():d},c=X(i),l=[];for(let u of c){let d=l[l.length-1];d&&a(d.l)===a(u)?(d.n++,d.all.push(u)):l.push({l:u,n:1,all:[u]})}let f="";for(let u of l)if(!(e.d&&u.n<2)&&!(e.u&&u.n>1)){if(e.D){f+=u.all.map(d=>d+`
`).join("");continue}f+=(e.c?String(u.n).padStart(7)+" ":"")+u.l+`
`}if(r){try{n.fs.writeFile(n.sh.cwd,r,f,!1)}catch(u){return n.fsErr(r,u),1}return 0}return n.out(f),0};function Ln(n){let t=[];for(let e of n.split(",")){let s=/^(\d*)(-?)(\d*)$/.exec(e);if(!s||s[1]===""&&s[3]==="")throw new Error("invalid field range");let r=s[1]?+s[1]:1,i=s[2]?s[3]?+s[3]:1/0:r;if(r===0)throw new Error("fields and positions are numbered from 1");t.push([r,i])}return t}A.cut=n=>{let t=q(n,{flags:"snz",vals:"dfcb",long:{delimiter:"d:",fields:"f:",characters:"c:",bytes:"b:","only-delimited":"s",complement:"C","output-delimiter":"O:"}});if(!t)return 1;let e=t.f;if(!e.f&&!e.c&&!e.b)return n.error("you must specify a list of bytes, characters, or fields"),n.err(`Try 'cut --help' for more information.
`),1;let s;try{s=Ln(e.f||e.c||e.b)}catch(a){return n.error(a.message==="invalid field range"?`invalid ${e.f?"field":"byte/character position"} range`:a.message),n.err(`Try 'cut --help' for more information.
`),1}let r=a=>{let c=s.some(([l,f])=>a>=l&&a<=f);return e.C?!c:c},i=e.d??"	";if(e.d!==void 0&&[...e.d].length!==1)return n.error("the delimiter must be a single character"),n.err(`Try 'cut --help' for more information.
`),1;let o=e.O??i;return Y(n,t.rest,a=>{let c="";for(let l of X(a))if(e.f){if(!l.includes(i)){e.s||(c+=l+`
`);continue}let f=l.split(i);c+=f.filter((u,d)=>r(d+1)).join(o)+`
`}else{let f=[...l];c+=f.filter((u,d)=>r(d+1)).join("")+`
`}n.out(c)})};function Vt(n){let t=[],e=0,[s]=[n],r={upper:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",lower:"abcdefghijklmnopqrstuvwxyz",digit:"0123456789",space:` 	
\r\f\v`,blank:" 	",punct:"!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"};r.alpha=r.upper+r.lower,r.alnum=r.alpha+r.digit,r.xdigit="0123456789ABCDEFabcdef";let i=()=>{let o=s[e+1];e+=2;let a={n:`
`,t:"	",r:"\r","\\":"\\",a:"\x07",b:"\b",f:"\f",v:"\v"};if(o in a)return a[o];if(/[0-7]/.test(o)){let c=o;for(;c.length<3&&/[0-7]/.test(s[e]);)c+=s[e++];return String.fromCharCode(parseInt(c,8))}return o};for(;e<s.length;){if(s[e]==="["&&s[e+1]===":"){let a=s.indexOf(":]",e);if(a>0){let c=s.slice(e+2,a);if(!r[c])throw new Error(`invalid character class ${z(c)}`);t.push(...r[c]),t.push({cls:c}),t.pop(),t.classes=t.classes||[],t.classes.push(c),e=a+2;continue}}if(s[e]==="["&&/^\[.\*\d*\]/.test(s.slice(e))){let a=/^\[(.)\*(\d*)\]/.exec(s.slice(e));t.push({rep:a[1],n:a[2]?+a[2]:null}),e+=a[0].length;continue}let o=s[e]==="\\"&&e+1<s.length?i():s[e++];if(s[e]==="-"&&e+1<s.length){e++;let a=s[e]==="\\"&&e+1<s.length?i():s[e++];if(a.charCodeAt(0)<o.charCodeAt(0))throw new Error(`range-endpoints of '${o}-${a}' are in reverse collating sequence order`);for(let c=o.charCodeAt(0);c<=a.charCodeAt(0);c++)t.push(String.fromCharCode(c));continue}t.push(o)}return t}A.tr=n=>{let t=q(n,{flags:"dscCt",long:{delete:"d","squeeze-repeats":"s",complement:"c"}});if(!t)return 1;let e=t.f,s=e.c||e.C,[r,i]=t.rest;if(r===void 0)return n.error("missing operand"),n.err(`Try 'tr --help' for more information.
`),1;if(!e.d&&!e.s&&i===void 0)return n.error(`missing operand after ${ge(r)}`),n.err(`Two strings must be given when translating.
`),n.err(`Try 'tr --help' for more information.
`),1;if(t.rest.length>(e.d&&!e.s?1:2))return n.error(`extra operand ${z(t.rest[e.d&&!e.s?1:2])}`),n.err(`Try 'tr --help' for more information.
`),1;let o,a;try{o=Vt(r),a=i!==void 0?Vt(i):null}catch(h){return n.error(h.message),1}let c=n.stdin?n.stdin.readAll():"",l=new Set(o.filter(h=>typeof h=="string")),f=h=>s?!l.has(h):l.has(h),u="";if(e.d){for(let h of c)f(h)||(u+=h);if(e.s&&a){let h=new Set(a.filter(w=>typeof w=="string")),m="";for(let w of u)h.has(w)&&m.endsWith(w)||(m+=w);u=m}return n.out(u),0}let d=null;if(a){let h=[];for(let w of a)if(typeof w=="object"&&w.rep!==void 0){let v=w.n??Math.max(0,o.length-(a.length-1));for(let $=0;$<v;$++)h.push(w.rep)}else h.push(w);let m=o.filter(w=>typeof w=="string");if(o.classes&&o.classes.includes("lower")&&a.classes&&a.classes.includes("upper"),d=new Map,s){let w=h[h.length-1];for(let v=0;v<256;v++){let $=String.fromCharCode(v);l.has($)||d.set($,w)}}else m.forEach((w,v)=>d.set(w,h[Math.min(v,h.length-1)]))}let g=new Set((a||o).filter(h=>typeof h=="string")),p=null;for(let h of c)d&&(s?!l.has(h):d.has(h))&&(h=d.get(h)??h),!(e.s&&h===p&&(a?g.has(h):f(h)))&&(u+=h,p=h);return n.out(u),0};A.rev=n=>Y(n,n.args,t=>n.out(X(t).map(e=>[...e].reverse().join("")+`
`).join("")));A.paste=n=>{let t=q(n,{flags:"s",vals:"d"});if(!t)return 1;let e=t.f.d!==void 0?se(t.f.d,{printf:!0})[0]||"":"	",s=[],r=t.rest.length?t.rest:["-"],i=r.filter(f=>f==="-").length,o=null,a=0;if(!t.f.s&&i>1){o=X(n.stdin?n.stdin.readAll():"");let f=r.map(()=>[]),u=r.map((d,g)=>d==="-"?g:-1).filter(d=>d>=0);o.forEach((d,g)=>f[u[g%u.length]].push(d));for(let d=0;d<r.length;d++)r[d]==="-"?s.push(f[d]):a|=Y(n,[r[d]],g=>s.push(X(g)))}else a=Y(n,t.rest,f=>s.push(X(f)));let c=f=>e.length?e[f%e.length]:"",l="";if(t.f.s)for(let f of s)l+=f.map((u,d)=>(d?c(d-1):"")+u).join("")+`
`;else{let f=Math.max(0,...s.map(u=>u.length));for(let u=0;u<f;u++)l+=s.map((d,g)=>(g?c(g-1):"")+(d[u]??"")).join("")+`
`}return n.out(l),a};A.fold=n=>{let t=q(n,{flags:"sb",vals:"w"},{numericDash:"w"});if(!t)return 1;let e=parseInt(t.f.w||"80",10);return Y(n,t.rest,s=>{let r="";for(let i of s.split(`
`).slice(0,s.endsWith(`
`)?-1:void 0)){let o=i;for(;o.length>e;){let a=e;if(t.f.s){let c=o.lastIndexOf(" ",e-1);c>=0&&(a=c+1)}r+=o.slice(0,a)+`
`,o=o.slice(a)}r+=o+`
`}n.out(r)})};A.column=n=>{let t=q(n,{flags:"t",vals:"s"});return t?Y(n,t.rest,e=>{let s=X(e);if(!t.f.t){n.out(s.map(a=>a+`
`).join(""));return}let r=s.filter(a=>a.trim()).map(a=>t.f.s?a.split(new RegExp("["+ve(t.f.s)+"]+")):a.trim().split(/\s+/)),i=Math.max(...r.map(a=>a.length)),o=Array.from({length:i},(a,c)=>Math.max(...r.map(l=>(l[c]||"").length)));n.out(r.map(a=>a.map((c,l)=>l===a.length-1?c:c.padEnd(o[l])).join("  ")+`
`).join(""))}):1};A.expand=n=>Y(n,n.args.filter(t=>t[0]!=="-"),t=>n.out(t.split(`
`).map(e=>{let s="";for(let r of e)r==="	"?s+=" ".repeat(8-s.length%8):s+=r;return s}).join(`
`)));A.comm=n=>{let t=q(n,{flags:"123"});if(!t)return 1;if(t.rest.length!==2)return n.error("missing operand"),1;let e=[],s=[],r=Y(n,[t.rest[0]],l=>{e=X(l)});if(r|=Y(n,[t.rest[1]],l=>{s=X(l)}),r)return 1;let i=0,o=0,a="",c=(l,f)=>{if(t.f[l])return;let u=["","1","2"].slice(0,l).filter((d,g)=>g>0&&!t.f[g]).length;a+="	".repeat(u)+f+`
`};for(;i<e.length||o<s.length;)o>=s.length||i<e.length&&e[i]<s[o]?c(1,e[i++]):i>=e.length||s[o]<e[i]?c(2,s[o++]):(c(3,e[i]),i++,o++);return n.out(a),0};A.diff=n=>{let t=q(n,{flags:"qsuiwB"});if(!t)return 2;if(t.rest.length!==2)return n.error(`missing operand after ${z(t.rest[0]||"diff")}`),2;let e=[];for(let p of t.rest)try{e.push(p==="-"?n.stdin.readAll():n.fs.readFile(n.sh.cwd,p))}catch(h){return n.fsErr(p,h),2}let s=p=>t.f.i?p.toLowerCase():t.f.w?p.replace(/\s+/g,""):p,r=X(e[0]),i=X(e[1]);if(r.length===i.length&&r.every((p,h)=>s(p)===s(i[h])))return t.f.s&&n.out(`Files ${t.rest[0]} and ${t.rest[1]} are identical
`),0;if(t.f.q)return n.out(`Files ${t.rest[0]} and ${t.rest[1]} differ
`),1;let o=r.length,a=i.length;if(o*a>4e6)return n.out(`Files ${t.rest[0]} and ${t.rest[1]} differ
`),1;let c=Array.from({length:o+1},()=>new Int32Array(a+1));for(let p=o-1;p>=0;p--)for(let h=a-1;h>=0;h--)c[p][h]=s(r[p])===s(i[h])?c[p+1][h+1]+1:Math.max(c[p+1][h],c[p][h+1]);let l=[],f=0,u=0;for(;f<o||u<a;)f<o&&u<a&&s(r[f])===s(i[u])?(l.push(["=",f,u]),f++,u++):u<a&&(f>=o||c[f][u+1]>=c[f+1][u])?(l.push(["+",f,u]),u++):(l.push(["-",f,u]),f++);let d="",g=(p,h)=>p===h?String(p):`${p},${h}`;for(let p=0;p<l.length;){if(l[p][0]==="="){p++;continue}let h=[],m=[],w=l[p][1],v=l[p][2];for(;p<l.length&&l[p][0]!=="=";)l[p][0]==="-"?h.push(l[p][1]):m.push(l[p][2]),p++;h.length&&m.length?d+=`${g(h[0]+1,h[h.length-1]+1)}c${g(m[0]+1,m[m.length-1]+1)}
`+h.map($=>"< "+r[$]+`
`).join("")+`---
`+m.map($=>"> "+i[$]+`
`).join(""):h.length?d+=`${g(h[0]+1,h[h.length-1]+1)}d${v}
`+h.map($=>"< "+r[$]+`
`).join(""):d+=`${w}a${g(m[0]+1,m[m.length-1]+1)}
`+m.map($=>"> "+i[$]+`
`).join("")}return n.out(d),1};A.cmp=n=>{let[t,e]=n.args.filter(a=>a[0]!=="-"),s,r;try{s=n.fs.readFile(n.sh.cwd,t),r=n.fs.readFile(n.sh.cwd,e)}catch(a){return n.fsErr(t,a),2}if(s===r)return 0;let i=0,o=1;for(;i<s.length&&i<r.length&&s[i]===r[i];)s[i]===`
`&&o++,i++;return n.args.includes("-s")?1:i>=s.length||i>=r.length?(n.err(`cmp: EOF on ${i>=s.length?t:e} after byte ${i}, line ${o-(s[i-1]===`
`?1:0)}
`),1):(n.out(`${t} ${e} differ: byte ${i+1}, line ${o}
`),1)};A.find=n=>{let t=n.args,e=0,s=[];for(;e<t.length&&!/^[-(!)]/.test(t[e]);)s.push(t[e++]);s.length||s.push(".");let r=t.slice(e),i=1/0,o=0,a=0,c=y=>{throw new Error(y)},l=()=>{let y=r[a++];if(y==="("){let M=u();return r[a++]!==")"&&c("invalid expression; you have too many '('"),M}if(y==="!"||y==="-not")return{k:"not",e:l()};let x=()=>{let M=r[a++];return M===void 0&&c(`missing argument to \`${y}'`),M};switch(y){case"-name":case"-iname":{let M=x();return{k:"name",re:Ue(M,y==="-iname"?"i":"")}}case"-path":case"-wholename":case"-ipath":{let M=x();return{k:"path",re:Ue(M,y==="-ipath"?"i":"")}}case"-regex":{let M=x();return{k:"regex",re:new RegExp("^(?:"+$e(M,{ere:!1}).source+")$")}}case"-type":{let M=x();return/^[fdlbcps]$/.test(M)||c(`Unknown argument to -type: ${M}`),{k:"type",v:M}}case"-xtype":{let M=x();return/^[fdlbcps]$/.test(M)||c(`Unknown argument to -xtype: ${M}`),{k:"xtype",v:M}}case"-newermt":{let M=x(),R=/^(\d{4})-(\d\d)-(\d\d)(?:[ T](\d\d):(\d\d)(?::(\d\d))?)?$/.exec(M.trim());return R||c(`I cannot figure out how to interpret \`${M}' as a date or time`),{k:"newer",mt:(Date.UTC(+R[1],+R[2]-1,+R[3],+(R[4]||0),+(R[5]||0),+(R[6]||0))-330*6e4-Date.UTC(2026,8,29,4,30,0))/6e4}}case"-maxdepth":return i=parseInt(x(),10),{k:"true"};case"-mindepth":return o=parseInt(x(),10),{k:"true"};case"-empty":return{k:"empty"};case"-size":{let M=x(),R=/^([+-]?)(\d+)([ckMGbw]?)$/.exec(M);return R||c(`invalid argument \`${M}' to \`-size'`),{k:"size",sign:R[1],n:+R[2],u:R[3]||"b"}}case"-perm":return{k:"perm",v:x()};case"-user":case"-group":return{k:"user",v:x()};case"-newer":{let M=x(),R=n.fs.tryGet(n.sh.cwd,M);return R||c(`\`${M}': No such file or directory`),{k:"newer",mt:R.mt}}case"-mtime":case"-mmin":case"-atime":case"-ctime":case"-amin":case"-cmin":{let M=x(),R=/^([+-]?)(\d+)$/.exec(M);return R||c(`invalid argument \`${M}' to \`${y}'`),{k:"age",sign:R[1],n:+R[2],min:/min$/.test(y)}}case"-executable":return{k:"exec-bit"};case"-readable":return{k:"true"};case"-print":return{k:"print"};case"-print0":return{k:"print0"};case"-delete":return{k:"delete"};case"-true":return{k:"true"};case"-false":return{k:"false"};case"-prune":return{k:"prune"};case"-quit":return{k:"quit"};case"-ls":return{k:"ls"};case"-printf":return{k:"printf",fmt:x()};case"-exec":case"-ok":{let M=[],R=!1;for(;a<r.length&&r[a]!==";"&&!(r[a]==="+"&&r[a-1]==="{}");)M.push(r[a++]);return a>=r.length&&c(`missing argument to \`${y}'`),R=r[a]==="+",a++,{k:"exec",cmd:M,plus:R,batch:[]}}default:y===void 0&&c("expected an expression"),c(`unknown predicate \`${y}'`)}},f=()=>{let y=l();for(;a<r.length&&r[a]!=="-o"&&r[a]!=="-or"&&r[a]!==")"&&r[a]!==",";)(r[a]==="-a"||r[a]==="-and")&&a++,y={k:"and",a:y,b:l()};return y},u=()=>{let y=f();for(;r[a]==="-o"||r[a]==="-or";)a++,y={k:"or",a:y,b:f()};return y},d;try{d=r.length?u():{k:"true"},a<r.length&&c(`paths must precede expression: \`${r[a]}'`)}catch(y){return n.err(`find: ${y.message}
`),1}let g=JSON.stringify(d,(y,x)=>y==="re"?void 0:x).match(/"k":"(print|print0|delete|exec|ls|printf)"/),p=[];(function y(x){x&&(x.k==="exec"&&p.push(x),y(x.a),y(x.b),y(x.e))})(d);let h="",m=0,w=!1,v=[],$=n.fs,S=(y,x)=>{switch(y.k){case"true":return!0;case"false":return!1;case"and":return S(y.a,x)&&S(y.b,x);case"or":return S(y.a,x)||S(y.b,x);case"not":return!S(y.e,x);case"name":return y.re.test(x.name);case"path":return y.re.test(x.path);case"regex":return y.re.test(x.path);case"type":return y.v===(x.node.t==="d"?"d":x.node.t==="l"?"l":"f");case"xtype":{let M=x.node;if(M.t==="l"){let R=null;try{R=$.get(n.sh.cwd,x.path)}catch{R=null}M=R||M}return y.v===(M.t==="d"?"d":M.t==="l"?"l":"f")}case"empty":return x.node.t==="d"?x.node.c.size===0:x.node.t==="l"?!1:x.node.data.length===0;case"age":{let M=$.now()-x.node.mt,R=y.min?Math.ceil(M):Math.floor(M/1440);return y.sign==="+"?R>y.n:y.sign==="-"?R<y.n:R===y.n}case"size":{let M=x.node.t==="d"?4096:re(x.node.data),R={c:1,k:1024,M:1048576,G:1073741824,b:512,w:2}[y.u],E=Math.ceil(M/R);return y.sign==="+"?E>y.n:y.sign==="-"?E<y.n:E===y.n}case"perm":{let M=x.node.mode&4095;if(y.v[0]==="-"){let R=parseInt(y.v.slice(1),8);return(M&R)===R}if(y.v[0]==="/"){let R=parseInt(y.v.slice(1),8);return(M&R)!==0}return M===parseInt(y.v,8)}case"user":return y.v===(x.node.owner===U?U:"root");case"newer":return x.node.mt>y.mt;case"exec-bit":return $.can(x.node,1);case"print":return h+=x.path+`
`,!0;case"print0":return h+=x.path+"\0",!0;case"ls":return h+=`${me(x.node)} ${x.path}
`,!0;case"printf":{let M=y.fmt.replace(/%([psfhdm])/g,(R,E)=>E==="p"?x.path:E==="f"?x.name:E==="s"?String(x.node.t==="d"?4096:re(x.node.data)):E==="h"?x.path.includes("/")?x.path.slice(0,x.path.lastIndexOf("/")):".":E==="d"?String(x.depth):(x.node.mode&511).toString(8));return h+=se(M,{printf:!0})[0],!0}case"delete":return v.push(x.path),!0;case"prune":return x.prune=!0,!0;case"quit":return w=!0,!0;case"exec":{if(y.plus)return y.batch.push(x.path),!0;T();let M=y.cmd.map(R=>R.replace(/\{\}/g,x.path));return b(M)===0}}return!1},T=()=>{h&&(n.out(h),h="")},b=y=>n.exec(y),N=(y,x,M)=>{if(w)return;n.step();let R=M===0?y.replace(/\/+$/,"").split("/").pop()||y:y.split("/").pop(),E={path:y,node:x,name:R,depth:M,prune:!1};if(M>=o&&S(d,E)&&!g&&(h+=y+`
`),x.t==="d"&&M<i&&!E.prune){if(!$.can(x,4)){T(),n.err(`find: ${ge(y)}: Permission denied
`),m=1;return}for(let O of[...x.c.keys()].sort(xe))N((y.endsWith("/")?y:y+"/")+O,x.c.get(O),M+1)}};for(let y of s){let x;try{x=$.get(n.sh.cwd,y,!y.endsWith("/"))}catch(M){if(!(M instanceof j))throw M;T(),n.err(`find: ${ge(y)}: ${P[M.code]}
`),m=1;continue}N(y,x,0)}T();for(let y of p)if(y.plus&&y.batch.length){let x=[];for(let M of y.cmd)M==="{}"?x.push(...y.batch):x.push(M);b(x)}for(let y of v.reverse())try{let x=$.get(n.sh.cwd,y,!0);if(x.t==="d"&&x.c.size){n.err(`find: cannot delete ${ge(y)}: Directory not empty
`),m=1;continue}$.unlink(n.sh.cwd,y)}catch(x){if(!(x instanceof j))throw x}return m};A.basename=n=>{let t=q(n,{flags:"az",vals:"s"});if(!t)return 1;if(!t.rest.length)return n.error("missing operand"),n.err(`Try 'basename --help' for more information.
`),1;let e=(s,r)=>{let i=s.replace(/\/+$/,"");return i===""&&s.startsWith("/")?"/":(i=i.slice(i.lastIndexOf("/")+1),r&&i.endsWith(r)&&i!==r&&(i=i.slice(0,-r.length)),i)};if(t.f.a||t.f.s){for(let s of t.rest)n.out(e(s,t.f.s)+`
`);return 0}return n.out(e(t.rest[0],t.rest[1])+`
`),0};A.dirname=n=>{if(!n.args.length)return n.error("missing operand"),1;for(let t of n.args){let e=t.replace(/\/+$/,"");if(e===""){n.out(`/
`);continue}let s=e.lastIndexOf("/");e=s<0?".":e.slice(0,s).replace(/\/+$/,"")||"/",n.out(e+`
`)}return 0};A.realpath=A.readlink=n=>{let t=n.args.filter(r=>r[0]!=="-"),e=n.name==="realpath"||n.args.some(r=>/^-[a-z]*[fem]/.test(r)),s=0;for(let r of t){if(!e){let o=n.fs.tryLget(n.sh.cwd,r);if(!o||o.t!=="l"){s=1;continue}n.out(o.target+`
`);continue}let i;try{i=n.fs.real(n.sh.cwd,r)}catch{s=1;continue}if(n.name==="realpath"&&!n.fs.tryGet("/",i)){n.error(`${r}: No such file or directory`),s=1;continue}n.out(i+`
`)}return s};A.whoami=n=>(n.out(U+`
`),0);A.logname=A.whoami;A.hostname=n=>(n.out(`saarthi
`),0);A.id=n=>(n.out(n.args.includes("-u")?`1000
`:n.args.includes("-un")?`student
`:`uid=1000(student) gid=1000(student) groups=1000(student),4(adm),27(sudo)
`),0);A.groups=n=>(n.out(`student adm sudo
`),0);A.uname=n=>{let t=n.args.join(""),e={s:"Linux",n:"saarthi",r:"6.8.0-45-generic",v:"#45-Ubuntu SMP PREEMPT_DYNAMIC",m:"x86_64",o:"GNU/Linux"};return t?t.includes("a")?(n.out(`${e.s} ${e.n} ${e.r} ${e.v} ${e.m} ${e.m} ${e.m} ${e.o}
`),0):(n.out([..."snrvmo"].filter(s=>t.includes(s)).map(s=>e[s]).join(" ")+`
`),0):(n.out(`Linux
`),0)};A.date=n=>{let t=new Date(Date.UTC(2026,8,29,4,30,0)+198e5),e=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],s=["January","February","March","April","May","June","July","August","September","October","November","December"],r=m=>String(m).padStart(2,"0"),i=t.getUTCFullYear(),o=t.getUTCMonth(),a=t.getUTCDate(),c=t.getUTCHours(),l=t.getUTCMinutes(),f=t.getUTCSeconds(),u=t.getUTCDay(),d=n.args.find(m=>m.startsWith("+")),g=d?d.slice(1):"%a %b %e %H:%M:%S %Z %Y",p=Date.UTC(i,0,1),h={Y:i,y:r(i%100),m:r(o+1),d:r(a),e:String(a).padStart(2," "),H:r(c),M:r(l),S:r(f),A:e[u],a:e[u].slice(0,3),B:s[o],b:s[o].slice(0,3),h:s[o].slice(0,3),j:String(Math.floor((Date.UTC(i,o,a)-p)/864e5)+1).padStart(3,"0"),Z:"IST",z:"+0530",s:String(Math.floor(Date.UTC(2026,8,29,4,30,0)/1e3)),F:`${i}-${r(o+1)}-${r(a)}`,T:`${r(c)}:${r(l)}:${r(f)}`,D:`${r(o+1)}/${r(a)}/${r(i%100)}`,p:c<12?"AM":"PM",I:r(c%12||12),u:String(u||7),w:String(u),n:`
`,t:"	","%":"%",R:`${r(c)}:${r(l)}`,N:"000000000",C:"20",U:"39",V:"40"};return n.out(g.replace(/%-?([a-zA-Z%])/g,(m,w)=>w in h?m[1]==="-"?String(h[w]).replace(/^[0 ]+(?=.)/,""):h[w]:m)+`
`),0};var wt=["January","February","March","April","May","June","July","August","September","October","November","December"];function qt(n,t,e){let s=e?`${wt[t]} ${n}`:wt[t],r=Math.floor((20-s.length)/2),i=[(" ".repeat(r)+s).padEnd(20),"Su Mo Tu We Th Fr Sa"],o=new Date(Date.UTC(n,t,1)).getUTCDay(),a=new Date(Date.UTC(n,t+1,0)).getUTCDate(),c="   ".repeat(o),l=o;for(let f=1;f<=a;f++)c+=String(f).padStart(2)+(l<6?" ":""),++l===7&&(i.push(c.padEnd(20)),c="",l=0);for(c&&i.push(c.padEnd(20));i.length<8;)i.push(" ".repeat(20));return i}A.cal=n=>{let t=n.args.filter(c=>!c.startsWith("-")),e=n.args.includes("-y"),s=c=>/^\d+$/.test(c)?+c-1:wt.findIndex(f=>f.toLowerCase().startsWith(String(c).toLowerCase().slice(0,3))),r=2026,i=8,o=e;if(t.length===1){if(!/^\d+$/.test(t[0])||+t[0]<1||+t[0]>9999)return n.error(`year \`${t[0]}' not in range 1..9999`),1;r=+t[0],o=!0}else if(t.length>=2){if(i=s(t[0]),r=+t[1],i<0||i>11)return n.error(`${t[0]} is neither a month number (1..12) nor a name`),1;if(!(r>=1&&r<=9999))return n.error(`year \`${t[1]}' not in range 1..9999`),1}if(!o)return n.out(qt(r,i,!0).map(c=>c+"  ").join(`
`)+`
`),0;let a=[String(r).padStart(Math.floor((64+String(r).length)/2)).padEnd(64),""];for(let c=0;c<12;c+=3){let l=[0,1,2].map(f=>qt(r,c+f,!1));for(let f=0;f<8;f++)a.push(l.map(u=>u[f]).join("  ")+"  ")}return n.out(a.join(`
`)+`
`),0};A.who=n=>n.args.includes("-q")?(n.out(`student
# users=1
`),0):n.args.join(" ")==="am i"?(n.out(`student  pts/0        2026-09-29 09:45 (10.0.2.2)
`),0):(n.out((n.args.includes("-H")?`NAME     LINE         TIME             COMMENT
`:"")+`student  pts/0        2026-09-29 09:45 (10.0.2.2)
`),0);A.users=n=>(n.out(`student
`),0);A.w=n=>(n.out(` 10:00:00 up 3 days,  2:14,  1 user,  load average: 0.08, 0.05, 0.01
USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT
student  pts/0    10.0.2.2         09:45    0.00s  0.04s  0.00s w
`),0);A.uptime=n=>(n.out(` 10:00:00 up 3 days,  2:14,  1 user,  load average: 0.08, 0.05, 0.01
`),0);A.sleep=n=>n.args.length?0:(n.error("missing operand"),1);A.clear=()=>0;A.sync=()=>0;A.man=n=>(n.err(`No manual entry for ${n.args[0]||""} (manual pages are not installed in the practice lab; try '${n.args[0]||"cmd"} --help' on a real Linux system)
`),16);A.which=n=>{let t=0;for(let e of n.args)we[e]?n.out("/usr/bin/"+e+`
`):t=1;return t};A.whereis=n=>{for(let t of n.args)n.out(`${t}:${we[t]?" /usr/bin/"+t:""}
`);return 0};A.env=A.printenv=n=>{let t=[];for(let e of n.sh.scopes)for(let[s,r]of e)r.x&&!r.unset&&t.push([s,r.v??""]);if(n.name==="env"&&n.args.length){let e=0,s={};for(;e<n.args.length&&/^[A-Za-z_]\w*=/.test(n.args[e]);){let[r,...i]=n.args[e].split("=");s[r]=i.join("="),e++}if(e<n.args.length){let r={};for(let[i,o]of Object.entries(s))r[i]=n.sh.findVar(i),n.sh.scopes[0].set(i,{v:o,x:!0});try{return n.exec(n.args.slice(e))}finally{for(let[i,o]of Object.entries(r))o?n.sh.scopes[0].set(i,o):n.sh.scopes[0].delete(i)}}for(let[r,i]of Object.entries(s))t.push([r,i])}if(n.name==="printenv"&&n.args.length){let e=0;for(let s of n.args){let r=t.find(i=>i[0]===s);r?n.out(r[1]+`
`):e=1}return e}return n.out(t.map(([e,s])=>`${e}=${s}
`).join("")),0};{/* ── HDFS shell (hdfs dfs / hadoop fs) — simulated, single-node, inside ShellLab ──
   The HDFS namespace lives in the hidden folder /.hdfs of the same virtual disk, so the
   grader's file-state check covers HDFS too, and questions can pre-load HDFS files with
   "=== /.hdfs/user/student/sales.csv" lines. Default HDFS home: /user/student. */
const HR = "/.hdfs", HHOME = "/user/student", HBLOCK = 134217728;
function hBoot(fs) {
  let r = fs.root.c.get(".hdfs");
  if (r && r._hb) return r;
  if (!r || r.t !== "d") { r = fs._mk("d", U, 493); r.mt = 0; fs.root.c.set(".hdfs", r); }
  for (const p of ["user", "user/student", "tmp"]) {
    const parts = p.split("/"), name = parts.pop();
    let par = r; for (const q of parts) par = par.c.get(q);
    if (par && par.t === "d" && !par.c.has(name)) { const d = fs._mk("d", U, p === "tmp" ? 1023 : 493); d.mt = 0; par.c.set(name, d); }
  }
  r._hb = 1;
  return r;
}
function hAbs(fs, p) {
  p = String(p).replace(/^hdfs:\/\/[^/]*/, "");
  if (p === "") p = ".";
  return "/" + fs.norm("/", p.startsWith("/") ? p : HHOME + "/" + p).join("/");
}
function hNode(fs, hp) {
  let n = hBoot(fs);
  for (const s of hp.split("/").filter(Boolean)) { if (n.t !== "d") return null; n = n.c.get(s); if (!n) return null; }
  return n;
}
function hParent(fs, hp) {
  const parts = hp.split("/").filter(Boolean), name = parts.pop();
  return [hNode(fs, "/" + parts.join("/")), name];
}
function hSize(n) { if (n.t !== "d") return n.data.length; let s = 0; for (const c of n.c.values()) s += hSize(c); return s; }
function hUsed(n) { if (n.t !== "d") return n.data.length * (n.rep || 3); let s = 0; for (const c of n.c.values()) s += hUsed(c); return s; }
function hMarkRep(n, rep) { if (n.t === "d") { n.mode = n.mode & 1023; for (const c of n.c.values()) hMarkRep(c, rep); } else if (!n.rep) n.rep = rep || 3; }
function hClone(fs, src) { const c = fs.clone(src, !1); hMarkRep(c, 3); return c; }
function hPut(fs, hp, node) {
  const [par, name] = hParent(fs, hp);
  node.mt = fs.tick(); par.c.set(name, node); par.mt = node.mt; return node;
}
function hDel(fs, hp) {
  const [par, name] = hParent(fs, hp), n = par.c.get(name);
  par.c.delete(name); par.mt = fs.tick(); fs.count -= fs.size(n); return n;
}
function hPerm(n) {
  const m = n.mode, b = (x) => (x & 4 ? "r" : "-") + (x & 2 ? "w" : "-") + (x & 1 ? "x" : "-");
  let s = (n.t === "d" ? "d" : "-") + b(m >> 6) + b(m >> 3) + b(m);
  if (m & 512) s = s.slice(0, 9) + (m & 1 ? "t" : "T");
  return s;
}
function hDate(fs) {   // fixed listing time keeps -ls output identical for every correct answer
  const d = new Date(fs.timeOf({ mt: 0 }).getTime() + 198e5), z = (x) => String(x).padStart(2, "0");
  return `${d.getUTCFullYear()}-${z(d.getUTCMonth() + 1)}-${z(d.getUTCDate())} ${z(d.getUTCHours())}:${z(d.getUTCMinutes())}`;
}
function hHuman(b) {
  if (b < 1024) return String(b);
  const u = ["K", "M", "G", "T", "P"]; let v = b, i = -1;
  do { v /= 1024; i++; } while (v >= 1024 && i < u.length - 1);
  return v.toFixed(1) + " " + u[i];
}
function hGlob(fs, pat) {   // expand * ? [..] inside HDFS paths
  const abs = hAbs(fs, pat);
  if (!/[*?[]/.test(abs)) return [abs];
  const segs = abs.split("/").filter(Boolean);
  const rx = (g) => new RegExp("^" + g.replace(/[.+^${}()|\\]/g, "\\$&").replace(/\*/g, "[^/]*").replace(/\?/g, "[^/]") + "$");
  let cur = [["", hBoot(fs)]];
  for (const s of segs) {
    const nxt = [];
    for (const [p, n] of cur) {
      if (n.t !== "d") continue;
      if (/[*?[]/.test(s)) { const r = rx(s); for (const k of [...n.c.keys()].sort()) if (r.test(k) && !(k[0] === "." && s[0] !== ".")) nxt.push([p + "/" + k, n.c.get(k)]); }
      else if (n.c.has(s)) nxt.push([p + "/" + s, n.c.get(s)]);
    }
    cur = nxt;
  }
  return cur.map((x) => x[0]);
}
function hOpts(args, letters) {   // leading single-dash flags, e.g. -r -f -skipTrash
  const f = {}, rest = [];
  let i = 0;
  for (; i < args.length; i++) {
    const a = args[i];
    if (a === "--") { i++; break; }
    if (a === "-skipTrash" || a === "-ignore-crc" || a === "-crc" || a === "--ignore-fail-on-non-empty") { f[a.replace(/^-+/, "")] = !0; continue; }
    if (/^-[A-Za-z]+$/.test(a) && [...a.slice(1)].every((c) => letters.includes(c))) { for (const c of a.slice(1)) f[c] = !0; continue; }
    break;
  }
  for (; i < args.length; i++) rest.push(args[i]);
  return { f, rest };
}
const HCMDS = {
  ls(n, a, E) {
    const { f, rest } = hOpts(a, "RdhCSrtqu");
    const fs = n.fs, items = rest.length ? rest : ["."];
    const rows = [], lines = [];
    const fmtAll = () => {
      const w = { r: 3, o: 0, g: 0, s: 10 };
      for (const r of rows) { if (r.found != null) continue; w.r = Math.max(w.r, r.rep.length); w.o = Math.max(w.o, U.length); w.g = Math.max(w.g, 10); w.s = Math.max(w.s, r.size.length); }
      for (const r of rows) lines.push(r.found != null ? r.found : f.C ? r.path :
        `${r.perm} ${r.rep.padStart(w.r)} ${U.padEnd(w.o)} ${"supergroup".padEnd(w.g)} ${r.size.padStart(w.s)} ${r.date} ${r.path}`);
      rows.length = 0;
    };
    const row = (node, path) => rows.push({ perm: hPerm(node), rep: node.t === "d" ? "-" : String(node.rep || 3),
      size: f.h ? hHuman(node.t === "d" ? 0 : node.data.length) : String(node.t === "d" ? 0 : node.data.length), date: hDate(fs), path });
    const kids = (node) => {
      let k = [...node.c.keys()].filter((x) => x !== "").map((x) => [x, node.c.get(x)]);
      k.sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0));
      if (f.S) k.sort((x, y) => hSize(y[1]) - hSize(x[1]));
      if (f.t) k.sort((x, y) => y[1].mt - x[1].mt);
      if (f.r) k.reverse();
      return k;
    };
    const join = (p, k) => (p.endsWith("/") ? p + k : p + "/" + k);
    const walk = (node, p) => { for (const [k, c] of kids(node)) { row(c, join(p, k)); if (c.t === "d") walk(c, join(p, k)); } };
    let st = 0;
    for (const it of items) {
      const paths = hGlob(fs, it), shown = /[*?[]/.test(it);
      if (!paths.length || (!shown && !hNode(fs, paths[0]))) { E(`\`${it}': No such file or directory`); st = 1; continue; }
      for (const hp of paths) {
        const node = hNode(fs, hp);
        const disp = it.startsWith("/") || it.startsWith("hdfs:") || shown ? hp : (it === "." ? "" : it.replace(/\/+$/, ""));
        if (node.t !== "d" || f.d) { row(node, node.t === "d" && disp === "" ? "." : disp || hp); continue; }
        if (f.R) walk(node, disp === "" ? "" : disp);
        else {
          const k = kids(node);
          if (k.length && !f.C) rows.push({ found: `Found ${k.length} items` });
          for (const [nm, c] of k) row(c, disp === "" ? nm : join(disp, nm));
        }
      }
    }
    fmtAll(); if (lines.length) n.out(lines.join("\n") + "\n");
    return st;
  },
  mkdir(n, a, E) {
    const { f, rest } = hOpts(a, "p"), fs = n.fs;
    if (!rest.length) return E("Not enough arguments: expected 1 but got 0"), 1;
    let st = 0;
    for (const p of rest) {
      const hp = hAbs(fs, p), ex = hNode(fs, hp);
      if (ex) { if (!f.p || ex.t !== "d") { E(ex.t === "d" ? `\`${p}': File exists` : `\`${p}': Is not a directory`); st = 1; } continue; }
      const segs = hp.split("/").filter(Boolean);
      let cur = "";
      for (let i = 0; i < segs.length; i++) {
        cur += "/" + segs[i];
        const nd = hNode(fs, cur);
        if (nd) { if (nd.t !== "d") { E(`\`${p}': Is not a directory`); st = 1; break; } continue; }
        if (!f.p && i < segs.length - 1) { E(`\`${p}': No such file or directory`); st = 1; break; }
        hPut(fs, cur, fs._mk("d", U, 493)); fs.count++;
      }
    }
    return st;
  },
  touchz(n, a, E) {
    const fs = n.fs; let st = 0;
    if (!a.length) return E("Not enough arguments: expected 1 but got 0"), 1;
    for (const p of a) {
      const hp = hAbs(fs, p), ex = hNode(fs, hp);
      if (ex) { if (ex.t === "d") { E(`\`${p}': Is a directory`); st = 1; } else if (ex.data.length) { E(`\`${p}': Not a zero-length file`); st = 1; } continue; }
      const [par] = hParent(fs, hp);
      if (!par || par.t !== "d") { E(`\`${p}': No such file or directory`); st = 1; continue; }
      const nd = fs._mk("f", U, 420); nd.rep = 3; hPut(fs, hp, nd); fs.count++;
    }
    return st;
  },
  touch(n, a, E) { return HCMDS.touchz(n, a.filter((x) => !/^-[acm]$/.test(x)), (m) => E(m.replace("Not a zero-length file", "File exists"))) && 0; },
  put(n, a, E, name) {
    const { f, rest } = hOpts(a, "fpdl"), fs = n.fs, sh = n.sh;
    if (rest.length < 2) return E(rest.length ? `Not enough arguments: expected 2 but got 1` : "Not enough arguments: expected 1 but got 0"), 1;
    const dst = rest.pop(), hd = hAbs(fs, dst), dn = hNode(fs, hd);
    if (rest.length > 1 && (!dn || dn.t !== "d")) return E(dn ? `\`${dst}': Is not a directory` : `\`${dst}': No such file or directory`), 1;
    let st = 0;
    for (const src of rest) {
      let node;
      if (src === "-") { node = fs._mk("f", U, 420); node.data = n.stdin ? n.stdin.readAll() : ""; fs.count++; }
      else {
        const ln = fs.tryGet(sh.cwd, src);
        if (!ln) { E(`\`${src}': No such file or directory`); st = 1; continue; }
        node = hClone(fs, ln);
      }
      const target = dn && dn.t === "d" ? (hd === "/" ? "" : hd) + "/" + (src === "-" ? "-" : fs.norm(sh.cwd, src).pop()) : hd;
      const tn = hNode(fs, target);
      if (tn) { if (!f.f || tn.t === "d") { E(`\`${target !== hd ? target : dst}': File exists`); st = 1; fs.count -= fs.size(node); continue; } hDel(fs, target); }
      const [par] = hParent(fs, target);
      if (!par || par.t !== "d") { E(`\`${dst}': No such file or directory`); st = 1; fs.count -= fs.size(node); continue; }
      hMarkRep(node, 3); hPut(fs, target, node);
      if (name === "moveFromLocal" && src !== "-") { try { fs.unlink(sh.cwd, src); } catch (e) { /* ignore */ } }
    }
    return st;
  },
  get(n, a, E) {
    const { f, rest } = hOpts(a, "fpcrc"), fs = n.fs, sh = n.sh;
    if (rest.length < 1) return E("Not enough arguments: expected 1 but got 0"), 1;
    const dst = rest.length > 1 ? rest.pop() : ".";
    const ld = fs.tryGet(sh.cwd, dst);
    let st = 0;
    for (const src of rest) {
      const paths = hGlob(fs, src);
      if (!paths.length || !hNode(fs, paths[0])) { E(`\`${src}': No such file or directory`); st = 1; continue; }
      for (const hp of paths) {
        const node = hNode(fs, hp), base = hp.split("/").pop();
        const lt = ld && ld.t === "d" ? fs.abs(sh.cwd, dst) + "/" + base : fs.abs(sh.cwd, dst);
        const ex = fs.tryGet("/", lt);
        if (ex && !f.f) { E(`\`${ld && ld.t === "d" ? (dst === "." ? base : dst.replace(/\/+$/, "") + "/" + base) : dst}': File exists`); st = 1; continue; }
        try {
          if (node.t === "d") { const c = fs.clone(node, !1); const [par, nm] = fs.parentOf("/", lt); if (ex) fs.unlink("/", lt); par.c.set(nm, c); par.mt = fs.tick(); }
          else fs.writeFile("/", lt, node.data);
        } catch (e) { if (!(e instanceof j)) throw e; E(`\`${dst}': ${P[e.code] || e.code}`); st = 1; }
      }
    }
    return st;
  },
  cat(n, a, E, name) {
    const fs = n.fs; let st = 0;
    const { rest } = hOpts(a, "");
    if (!rest.length) return E("Not enough arguments: expected 1 but got 0"), 1;
    for (const p of rest) {
      const paths = hGlob(fs, p);
      if (!paths.length || !hNode(fs, paths[0])) { E(`\`${p}': No such file or directory`); st = 1; continue; }
      for (const hp of paths) {
        const node = hNode(fs, hp);
        if (node.t === "d") { E(`\`${/[*?[]/.test(p) ? hp : p}': Is a directory`); st = 1; continue; }
        let d = node.data;
        if (name === "head") d = d.slice(0, 1024); else if (name === "tail") d = d.slice(-1024);
        n.out(d);
      }
    }
    return st;
  },
  rm(n, a, E) {
    const { f, rest } = hOpts(a, "rRf"), fs = n.fs; let st = 0;
    if (!rest.length) return f.f ? 0 : (E("Not enough arguments: expected 1 but got 0"), 1);
    for (const p of rest) {
      const paths = hGlob(fs, p);
      if (!paths.length || !hNode(fs, paths[0])) { if (!f.f) { E(`\`${p}': No such file or directory`); st = 1; } continue; }
      for (const hp of paths) {
        const node = hNode(fs, hp), disp = /[*?[]/.test(p) ? hp : p;
        if (hp === "/") { E(`Input/output error`); st = 1; continue; }
        if (node.t === "d" && !(f.r || f.R)) { E(`\`${disp}': Is a directory`); st = 1; continue; }
        hDel(fs, hp); n.out(`Deleted ${disp}\n`);
      }
    }
    return st;
  },
  rmr(n, a, E) { return HCMDS.rm(n, ["-r", ...a], E); },
  rmdir(n, a, E) {
    const { f, rest } = hOpts(a, ""), fs = n.fs; let st = 0;
    for (const p of rest) {
      const hp = hAbs(fs, p), node = hNode(fs, hp);
      if (!node) { E(`\`${p}': No such file or directory`); st = 1; continue; }
      if (node.t !== "d") { E(`\`${p}': Is not a directory`); st = 1; continue; }
      if (node.c.size) { if (!f["ignore-fail-on-non-empty"]) { E(`\`${p}': Directory is not empty`); st = 1; } continue; }
      hDel(fs, hp);
    }
    return st;
  },
  cp(n, a, E, name) {
    const { f, rest } = hOpts(a, "fpd"), fs = n.fs;
    if (rest.length < 2) return E(`Not enough arguments: expected 2 but got ${rest.length}`), 1;
    const dst = rest.pop(), hd = hAbs(fs, dst), dn = hNode(fs, hd);
    const srcs = []; let st = 0;
    for (const s of rest) { const ps = hGlob(fs, s); if (!ps.length || !hNode(fs, ps[0])) { E(`\`${s}': No such file or directory`); st = 1; } else srcs.push(...ps.map((p) => [s, p])); }
    if (srcs.length > 1 && (!dn || dn.t !== "d")) return E(`\`${dst}': ${dn ? "Is not a directory" : "No such file or directory"}`), 1;
    for (const [s, hp] of srcs) {
      const node = hNode(fs, hp);
      const target = dn && dn.t === "d" ? (hd === "/" ? "" : hd) + "/" + hp.split("/").pop() : hd;
      if (target === hp) { E(`\`${s}': ${name === "mv" ? "Input/output error" : "File exists"}`); st = 1; continue; }
      if (name === "mv" && (target + "/").startsWith(hp + "/")) { E(`\`${s}' to \`${dst}': is a subdirectory of itself`); st = 1; continue; }
      const tn = hNode(fs, target);
      if (tn) { if (name === "mv" || !f.f || tn.t === "d") { E(`\`${target !== hd ? target : dst}': File exists`); st = 1; continue; } hDel(fs, target); }
      const [par] = hParent(fs, target);
      if (!par || par.t !== "d") { E(`\`${dst}': No such file or directory`); st = 1; continue; }
      if (name === "mv") { const nd = hDel(fs, hp); fs.count += fs.size(nd); hPut(fs, target, nd); }
      else { const c = fs.clone(node, !1); hMarkRep(c, node.rep || 3); if (c.t !== "d") c.rep = node.rep || 3; hPut(fs, target, c); }
    }
    return st;
  },
  appendToFile(n, a, E) {
    const fs = n.fs, sh = n.sh;
    if (a.length < 2) return E(`Not enough arguments: expected 2 but got ${a.length}`), 1;
    const dst = a[a.length - 1], hp = hAbs(fs, dst);
    let node = hNode(fs, hp);
    if (node && node.t === "d") return E(`\`${dst}': Is a directory`), 1;
    let add = "";
    for (const s of a.slice(0, -1)) {
      if (s === "-") { add += n.stdin ? n.stdin.readAll() : ""; continue; }
      try { add += fs.readFile(sh.cwd, s); } catch (e) { if (!(e instanceof j)) throw e; return E(`\`${s}': No such file or directory`), 1; }
    }
    if (!node) {
      const [par] = hParent(fs, hp);
      if (!par || par.t !== "d") return E(`\`${dst}': No such file or directory`), 1;
      node = fs._mk("f", U, 420); node.rep = 3; hPut(fs, hp, node); fs.count++;
    }
    node.data += add; node.mt = fs.tick();
    return 0;
  },
  getmerge(n, a, E) {
    const { f, rest } = hOpts(a, "n"), fs = n.fs, sh = n.sh;
    const nl = f.n || a.includes("-nl");
    const r = rest.filter((x) => x !== "-nl");
    if (r.length < 2) return E(`Not enough arguments: expected 2 but got ${r.length}`), 1;
    const dst = r.pop(); let out = "";
    for (const s of r) {
      const ps = hGlob(fs, s);
      if (!ps.length || !hNode(fs, ps[0])) return E(`\`${s}': No such file or directory`), 1;
      for (const hp of ps) {
        const node = hNode(fs, hp);
        const files = node.t === "d" ? [...node.c.keys()].sort().map((k) => node.c.get(k)).filter((x) => x.t !== "d") : [node];
        for (const x of files) out += x.data + (nl ? "\n" : "");
      }
    }
    try { fs.writeFile(sh.cwd, dst, out); } catch (e) { if (!(e instanceof j)) throw e; return E(`\`${dst}': ${P[e.code] || e.code}`), 1; }
    return 0;
  },
  du(n, a, E) {
    const { f, rest } = hOpts(a, "shvx"), fs = n.fs, items = rest.length ? rest : ["."];
    const rows = []; let st = 0;
    const fm = (b) => (f.h ? hHuman(b) : String(b));
    for (const it of items) {
      const ps = hGlob(fs, it);
      if (!ps.length || !hNode(fs, ps[0])) { E(`\`${it}': No such file or directory`); st = 1; continue; }
      for (const hp of ps) {
        const node = hNode(fs, hp), disp = it.startsWith("/") || /[*?[]/.test(it) ? hp : (it === "." ? hp : it.replace(/\/+$/, ""));
        if (f.s || node.t !== "d") rows.push([fm(hSize(node)), fm(hUsed(node)), disp]);
        else for (const k of [...node.c.keys()].sort()) { const c = node.c.get(k); rows.push([fm(hSize(c)), fm(hUsed(c)), (disp === "/" ? "" : disp) + "/" + k]); }
      }
    }
    if (rows.length) {
      const w0 = Math.max(...rows.map((r) => r[0].length)), w1 = Math.max(...rows.map((r) => r[1].length));
      if (f.v) n.out(`${"SIZE".padEnd(w0)}  ${"DISK_SPACE_CONSUMED_WITH_ALL_REPLICAS".padEnd(w1)}  FULL_PATH_NAME\n`);
      n.out(rows.map((r) => `${r[0].padEnd(w0)}  ${r[1].padEnd(w1)}  ${r[2]}`).join("\n") + "\n");
    }
    return st;
  },
  count(n, a, E) {
    const { f, rest } = hOpts(a, "qhvu"), fs = n.fs; let st = 0;
    if (!rest.length) return E("Not enough arguments: expected 1 but got 0"), 1;
    if (f.v) n.out(`${"DIR_COUNT".padStart(12)}${"FILE_COUNT".padStart(12)}${"CONTENT_SIZE".padStart(18)} PATHNAME\n`);
    for (const it of rest) {
      const ps = hGlob(fs, it);
      if (!ps.length || !hNode(fs, ps[0])) { E(`\`${it}': No such file or directory`); st = 1; continue; }
      for (const hp of ps) {
        const node = hNode(fs, hp); let d = 0, fl = 0;
        const w = (x) => { if (x.t === "d") { d++; for (const c of x.c.values()) w(c); } else fl++; };
        w(node);
        const sz = f.h ? hHuman(hSize(node)) : String(hSize(node));
        n.out(`${String(d).padStart(12)}${String(fl).padStart(12)}${sz.padStart(18)} ${/[*?[]/.test(it) || it.startsWith("/") ? hp : it}\n`);
      }
    }
    return st;
  },
  stat(n, a, E) {
    const fs = n.fs;
    let fmt = "%y", paths = a;
    if (a.length > 1 && a[0].includes("%")) { fmt = a[0]; paths = a.slice(1); }
    if (!paths.length) return E("Not enough arguments: expected 1 but got 0"), 1;
    let st = 0;
    for (const p of paths) {
      const hp = hAbs(fs, p), node = hNode(fs, hp);
      if (!node) { E(`\`${p}': No such file or directory`); st = 1; continue; }
      const out = fmt.replace(/%([bFgnorRuyY%])/g, (m, c) => ({
        b: String(node.t === "d" ? 0 : node.data.length), F: node.t === "d" ? "directory" : node.data.length ? "regular file" : "regular empty file",
        g: "supergroup", n: hp.split("/").pop() || "/", o: String(node.t === "d" ? 0 : HBLOCK), r: String(node.t === "d" ? 0 : node.rep || 3),
        R: String(node.t === "d" ? 0 : node.rep || 3), u: U, y: hDate(fs) + ":00", Y: String(fs.timeOf({ mt: 0 }).getTime()), "%": "%",
      })[c]);
      n.out(out.replace(/\\n/g, "\n") + "\n");
    }
    return st;
  },
  test(n, a, E) {
    if (a.length !== 2 || !/^-[defsz]$/.test(a[0])) return E("Usage: hadoop fs [generic options] -test -[defswrz] <path>"), 1;
    const node = hNode(n.fs, hAbs(n.fs, a[1])), o = a[0][1];
    if (!node) return 1;
    return ({ e: !0, d: node.t === "d", f: node.t !== "d", s: hSize(node) > 0, z: node.t !== "d" && node.data.length === 0 })[o] ? 0 : 1;
  },
  setrep(n, a, E) {
    const { f, rest } = hOpts(a, "Rw"), fs = n.fs;
    if (rest.length < 2 || !/^\d+$/.test(rest[0])) return E("Usage: hadoop fs [generic options] -setrep [-R] [-w] <rep> <path> ..."), 1;
    const rep = parseInt(rest[0], 10); let st = 0;
    if (rep < 1 || rep > 512) return E(`illegal replication, ${rep}`), 1;
    for (const p of rest.slice(1)) {
      const ps = hGlob(fs, p);
      if (!ps.length || !hNode(fs, ps[0])) { E(`\`${p}': No such file or directory`); st = 1; continue; }
      for (const hp of ps) {
        const set = (node, path) => {
          if (node.t === "d") { for (const k of [...node.c.keys()].sort()) set(node.c.get(k), (path === "/" ? "" : path) + "/" + k); return; }
          node.rep = rep; n.out(`Replication ${rep} set: ${path}\n`);
        };
        set(hNode(fs, hp), hp);
        if (f.w) n.out(`Waiting for ${hp} ... done\n`);
      }
    }
    return st;
  },
  chmod(n, a, E) {
    const { f, rest } = hOpts(a, "R"), fs = n.fs;
    if (rest.length < 2) return E("Not enough arguments: expected 2 but got " + rest.length), 1;
    const mode = rest[0]; let st = 0;
    const apply = (node) => {
      if (/^[0-7]{3,4}$/.test(mode)) node.mode = parseInt(mode, 8);
      else for (const part of mode.split(",")) {
        const m = /^([ugoa]*)([+\-=])([rwxt]*)$/.exec(part);
        if (!m) throw new Error("bad");
        const who = m[1] || "a", bits = { r: 4, w: 2, x: 1 };
        let v = 0; for (const c of m[3]) if (bits[c]) for (const w of who === "a" ? "ugo" : who) v |= bits[c] << ({ u: 6, g: 3, o: 0 })[w];
        if (m[3].includes("t")) v |= 512;
        if (m[2] === "+") node.mode |= v; else if (m[2] === "-") node.mode &= ~v;
        else { let mask = 0; for (const w of who === "a" ? "ugo" : who) mask |= 7 << ({ u: 6, g: 3, o: 0 })[w]; node.mode = (node.mode & ~mask) | v; }
      }
      if (f.R && node.t === "d") for (const c of node.c.values()) apply(c);
    };
    for (const p of rest.slice(1)) {
      const node = hNode(fs, hAbs(fs, p));
      if (!node) { E(`\`${p}': No such file or directory`); st = 1; continue; }
      try { apply(node); } catch (e) { return E(`chmod : mode '${mode}' does not match the expected pattern.`), 1; }
    }
    return st;
  },
  find(n, a, E) {
    const fs = n.fs, paths = [];
    let i = 0; for (; i < a.length && !a[i].startsWith("-"); i++) paths.push(a[i]);
    if (!paths.length) paths.push(".");
    let rx = null, typ = null;
    for (; i < a.length; i++) {
      if ((a[i] === "-name" || a[i] === "-iname") && a[i + 1] != null) {
        const g = a[++i]; rx = new RegExp("^" + g.replace(/[.+^${}()|\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$", a[i - 1] === "-iname" ? "i" : "");
      } else if (a[i] === "-type" && a[i + 1] != null) typ = a[++i];
      else if (a[i] === "-print" || a[i] === "-print0") continue;
      else return E(`Unexpected argument: ${a[i]}`), 1;
    }
    let st = 0;
    for (const p of paths) {
      const hp = hAbs(fs, p), node = hNode(fs, hp);
      if (!node) { E(`\`${p}': No such file or directory`); st = 1; continue; }
      const disp = p.startsWith("/") ? hp : p === "." ? "." : p.replace(/\/+$/, "");
      const w = (x, path, nm) => {
        if ((!rx || rx.test(nm)) && (!typ || (typ === "d") === (x.t === "d"))) n.out(path + "\n");
        if (x.t === "d") for (const k of [...x.c.keys()].sort()) w(x.c.get(k), (path === "/" ? "" : path) + "/" + k, k);
      };
      w(node, disp, hp.split("/").pop() || "/");
    }
    return st;
  },
  df(n, a) {
    const h = a.includes("-h"), used = hUsed(hBoot(n.fs)), cap = 10737418240;
    const v = (b) => (h ? hHuman(b) : String(b));
    const row = ["hdfs://localhost:9000", v(cap), v(used), v(cap - used), Math.round((used / cap) * 100) + "%"];
    const head = ["Filesystem", "Size", "Used", "Available", "Use%"];
    const w = head.map((x, i) => Math.max(x.length, row[i].length));
    n.out(head.map((x, i) => (i === 0 ? x.padEnd(w[i]) : x.padStart(w[i]))).join("  ") + "\n" + row.map((x, i) => (i === 0 ? x.padEnd(w[i]) : x.padStart(w[i]))).join("  ") + "\n");
    return 0;
  },
  expunge() { return 0; },
  checksum(n, a, E) {
    const fs = n.fs; let st = 0;
    for (const p of a) {
      const node = hNode(fs, hAbs(fs, p));
      if (!node || node.t === "d") { E(`\`${p}': ${node ? "Is a directory" : "No such file or directory"}`); st = 1; continue; }
      let h = 2166136261; for (let i = 0; i < node.data.length; i++) { h ^= node.data.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
      n.out(`${p}\tMD5-of-0MD5-of-512CRC32C\t${("0000000200000000000000000000000000000000" + h.toString(16).padStart(8, "0")).padEnd(56, "0")}\n`);
    }
    return st;
  },
};
const HALIAS = { copyFromLocal: "put", moveFromLocal: "put", copyToLocal: "get", text: "cat", head: "cat", tail: "cat", mv: "cp", lsr: "ls" };
const HHELP = `Usage: hadoop fs [generic options]
	[-appendToFile <localsrc> ... <dst>]
	[-cat [-ignoreCrc] <src> ...]
	[-checksum <src> ...]
	[-chmod [-R] <MODE[,MODE]... | OCTALMODE> PATH...]
	[-copyFromLocal [-f] <localsrc> ... <dst>]
	[-copyToLocal [-f] <src> ... <localdst>]
	[-count [-q] [-h] [-v] <path> ...]
	[-cp [-f] <src> ... <dst>]
	[-df [-h] [<path> ...]]
	[-du [-s] [-h] [-v] <path> ...]
	[-expunge]
	[-find <path> ... <expression> ...]
	[-get [-f] <src> ... <localdst>]
	[-getmerge [-nl] <src> <localdst>]
	[-head <file>]
	[-help [cmd ...]]
	[-ls [-C] [-d] [-h] [-r] [-t] [-S] [-R] [<path> ...]]
	[-mkdir [-p] <path> ...]
	[-moveFromLocal <localsrc> ... <dst>]
	[-mv <src> ... <dst>]
	[-put [-f] <localsrc> ... <dst>]
	[-rm [-f] [-r|-R] [-skipTrash] <src> ...]
	[-rmdir [--ignore-fail-on-non-empty] <dir> ...]
	[-setrep [-R] [-w] <rep> <path> ...]
	[-stat [format] <path> ...]
	[-tail [-f] <file>]
	[-test -[defsz] <path>]
	[-text [-ignoreCrc] <src> ...]
	[-touchz <path> ...]
	[-usage [cmd ...]]
`;
function hDfs(n, args, tool) {
  hBoot(n.fs);
  if (!args.length) return n.err(HHELP), 255;
  const raw = args[0], cmd = raw.replace(/^-/, "");
  if (raw === "-help" || raw === "-usage") return n.out(HHELP), 0;
  if (!raw.startsWith("-") || !(HCMDS[cmd] || HALIAS[cmd])) {
    n.err(`${raw}: Unknown command\nUsage: ${tool} [generic options]\n`);
    return 255;
  }
  const impl = HCMDS[HALIAS[cmd] || cmd];
  let rest = args.slice(1);
  if (cmd === "tail") rest = rest.filter((x) => x !== "-f");
  if (cmd === "lsr") rest = ["-R", ...rest];
  const E = (m) => n.err(`${cmd}: ${m}\n`);
  return impl(n, rest, E, cmd === "mv" ? "mv" : cmd);
}
A.hdfs = (n) => {
  const a = n.args;
  if (a[0] === "dfs") return hDfs(n, a.slice(1), "hdfs dfs");
  if (a[0] === "version") return n.out("Hadoop 3.3.6\nSource code repository https://github.com/apache/hadoop.git -r 1be78238728da9266a4f88195058f08fd012bf9c\nThis command was run using /opt/hadoop/share/hadoop/common/hadoop-common-3.3.6.jar\n"), 0;
  if (a[0] === "dfsadmin" && a[1] === "-report") {
    const used = hUsed(hBoot(n.fs));
    return n.out(`Configured Capacity: 10737418240 (10 GB)\nPresent Capacity: 10737418240 (10 GB)\nDFS Remaining: ${10737418240 - used}\nDFS Used: ${used}\nReplicated Blocks:\n\tUnder replicated blocks: 0\n\tMissing blocks: 0\n\n-------------------------------------------------\nLive datanodes (1):\n\nName: 127.0.0.1:9866 (localhost)\nDecommission Status : Normal\n`), 0;
  }
  if (a[0] === "fsck") {
    const fs = n.fs, p = a[1] || "/", hp = hAbs(fs, p), node = hNode(fs, hp);
    if (!node) return n.out(`FSCK started by student for path ${p}\nFSCK ended\n\n\nPath '${p}' does not exist\n`), 1;
    let files = 0, dirs = 0, size = 0, blocks = 0;
    const w = (x) => { if (x.t === "d") { dirs++; for (const c of x.c.values()) w(c); } else { files++; size += x.data.length; blocks += Math.max(1, Math.ceil(x.data.length / HBLOCK)); } };
    w(node);
    return n.out(`Status: HEALTHY\n Number of data-nodes:\t1\n Total size:\t${size} B\n Total dirs:\t${dirs}\n Total files:\t${files}\n Total blocks (validated):\t${blocks}\n Default replication factor:\t3\n Corrupt blocks:\t\t0\n Missing replicas:\t\t0\n\nThe filesystem under path '${p}' is HEALTHY\n`), 0;
  }
  n.err("Usage: hdfs [OPTIONS] SUBCOMMAND [SUBCOMMAND OPTIONS]\n\n    dfs          run a filesystem command on the file systems supported in Hadoop.\n    dfsadmin     run a DFS admin client\n    fsck         run a DFS filesystem checking utility\n    version      print the version\n");
  return a.length ? 1 : 0;
};
A.hadoop = (n) => {
  const a = n.args;
  if (a[0] === "fs" || a[0] === "dfs") return hDfs(n, a.slice(1), "hadoop fs");
  if (a[0] === "version") return A.hdfs(n);
  n.err("Usage: hadoop [OPTIONS] SUBCOMMAND [SUBCOMMAND OPTIONS]\n\n    fs           run a generic filesystem user client\n    version      print the version\n");
  return a.length ? 1 : 0;
};

}A.seq=n=>{n={...n,args:n.args.map(w=>/^-\d/.test(w)?"\0"+w:w)};let t=w=>w.replace(/^\u0000/,""),e=q(n,{flags:"w",vals:"sf",long:{separator:"s:","equal-width":"w",format:"f:"}},{}),s=e?{f:e.f,rest:e.rest.map(t)}:null;if(!s)return 1;let r=s.f,i=s.rest;if(!i.length)return n.error("missing operand"),n.err(`Try 'seq --help' for more information.
`),1;for(let w of i)if(!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(w))return n.error(`invalid floating point argument: ${ge(w)}`),n.err(`Try 'seq --help' for more information.
`),1;let[o,a,c]=i.length===1?["1","1",i[0]]:i.length===2?[i[0],"1",i[1]]:i,l=w=>(w.split(".")[1]||"").length,f=Math.max(l(o),l(a)),u=parseFloat(o),d=parseFloat(a),g=parseFloat(c);if(d===0)return n.error(`invalid Zero increment value: ${ge(a)}`),1;let p=[];for(let w=0;;w++){let v=u+w*d;if((d>0?v>g+1e-9:v<g-1e-9)||(p.push(v),p.length>2e5))break}let h=p.map(w=>r.f?pe(Ne(r.f).find(v=>typeof v=="object")||{flags:"",conv:"g"},w,{num:Number}):w.toFixed(f));if(r.f){let w=Ne(r.f);h=p.map(v=>w.map($=>typeof $=="string"?$:pe({...$,width:$.width?+$.width:null,prec:$.prec!==void 0?+$.prec:null},v,{num:Number})).join(""))}if(r.w){let w=Math.max(...h.map(v=>v.length));h=h.map(v=>v.startsWith("-")?"-"+v.slice(1).padStart(w-1,"0"):v.padStart(w,"0"))}let m=r.s!==void 0?se(r.s,{printf:!0})[0]:`
`;return h.length&&n.out(h.join(m)+`
`),0};A.yes=n=>{let t=(n.args.length?n.args.join(" "):"y")+`
`;for(let e=0;e<1e5;e++)n.out(t);return 0};A.tee=n=>{let t=q(n,{flags:"ai",long:{append:"a"}});if(!t)return 1;let e=n.stdin?n.stdin.readAll():"",s=0;for(let r of t.rest)if(r!=="/dev/null")try{n.fs.writeFile(n.sh.cwd,r,e,!!t.f.a)}catch(i){n.fsErr(r,i),s=1}return n.out(e),s};A.xargs=n=>{let t=q(n,{flags:"rt0p",vals:"nIdLP",long:{"max-args":"n:","no-run-if-empty":"r",verbose:"t",null:"0",delimiter:"d:"}},{stopAtNonOpt:!0});if(!t)return 1;let e=t.f,s=t.rest.length?t.rest:["echo"],r=n.stdin?n.stdin.readAll():"",i;if(e[0])i=r.split("\0").filter(l=>l!=="");else if(e.d!==void 0)i=r.split(se(e.d,{printf:!0})[0]).filter((l,f,u)=>!(f===u.length-1&&(l===""||l===`
`)));else if(e.I!==void 0||e.L!==void 0)i=X(r).map(l=>e.I!==void 0?l.replace(/^\s+/,""):l).filter(l=>l!=="");else{i=[];let l=/"([^"]*)"|'([^']*)'|((?:\\.|[^\s"'])+)/g,f;for(;f=l.exec(r);)i.push(f[1]??f[2]??f[3].replace(/\\(.)/g,"$1"))}let o=0,a=l=>{e.t&&n.err(l.join(" ")+`
`),n.step();let f=n.exec(l);f===127?o=127:f&&(o=123)};if(e.I!==void 0){for(let l of i)a(s.map(f=>f.split(e.I).join(l)));return o}if(!i.length)return e.r||a(s),o;let c=e.n?parseInt(e.n,10):e.L?parseInt(e.L,10):i.length;for(let l=0;l<i.length;l+=c)a([...s,...i.slice(l,l+c)]);return o};A.expr=n=>{let t=n.args,e=0,s=g=>/^[+-]?\d+$/.test(g),r=g=>{throw new Error(g)},i=()=>{let g=t[e++];if(g===void 0&&r("syntax error: missing argument after "+z(t[e-2]||"")),g==="("){let p=d();return t[e++]!==")"&&r("syntax error: expecting ')'"),p}if(g==="length")return String([...i()].length);if(g==="substr"){let p=i(),h=+i(),m=+i();return[...p].slice(h-1,h-1+m).join("")}if(g==="index"){let p=i(),h=i(),m=0;return[...p].forEach((w,v)=>{!m&&h.includes(w)&&(m=v+1)}),String(m)}if(g==="match"){let p=i(),h=i();return o(p,h)}return g},o=(g,p)=>{let m=new RegExp("^(?:"+$e(p).source+")").exec(g);return m?m.length>1?m[1]??"":String(m[0].length):/\\\(/.test(p)?"":"0"},a=()=>{let g=i();for(;t[e]===":";)e++,g=o(g,i());return g},c=()=>{let g=a();for(;["*","/","%"].includes(t[e]);){let p=t[e++],h=a();(!s(g)||!s(h))&&r("non-integer argument"),p!=="*"&&+h==0&&r("division by zero"),g=String(p==="*"?+g*+h:p==="/"?Math.trunc(+g/+h):+g%+h)}return g},l=()=>{let g=c();for(;t[e]==="+"||t[e]==="-";){let p=t[e++],h=c();(!s(g)||!s(h))&&r("non-integer argument"),g=String(p==="+"?+g+ +h:+g-+h)}return g},f=()=>{let g=l();for(;["<","<=","=","==","!=",">=",">"].includes(t[e]);){let p=t[e++],h=l(),m=s(g)&&s(h),w=m?+g:g,v=m?+h:h;g={"<":w<v,"<=":w<=v,"=":w===v,"==":w===v,"!=":w!==v,">=":w>=v,">":w>v}[p]?"1":"0"}return g},u=()=>{let g=f();for(;t[e]==="&";){e++;let p=f();g=g!==""&&g!=="0"&&p!==""&&p!=="0"?g:"0"}return g},d=()=>{let g=u();for(;t[e]==="|";){e++;let p=u();g=g!==""&&g!=="0"?g:p!==""&&p!=="0"?p:"0"}return g};try{t.length||r("missing operand");let g=d();return e<t.length&&r("syntax error: unexpected argument "+z(t[e])),n.out(g+`
`),g===""||g==="0"||/^-?0+$/.test(g)?1:0}catch(g){return n.error(g.message),2}};A.bc=n=>{let t=q(n,{flags:"lqs"});if(!t)return 1;let e="";if(Y(n,t.rest.length?t.rest:[],i=>{e+=i}))return 1;let r=Wn(e,!!t.f.l);return n.out(r.out),r.err&&n.err(r.err),0};A.factor=n=>{let t=n.args.length?n.args:X(n.stdin?n.stdin.readAll():"").flatMap(e=>e.trim().split(/\s+/)).filter(Boolean);for(let e of t){if(!/^\d+$/.test(e))return n.error(`${z(e)} is not a valid positive integer`),1;let s=parseInt(e,10),r=[];for(let i=2;i*i<=s;i++)for(;s%i===0;)r.push(i),s/=i;s>1&&r.push(s),n.out(`${e}:${r.map(i=>" "+i).join("")}
`)}return 0};A.shuf=n=>{let t=X(n.stdin?n.stdin.readAll():"");return n.out(t.map(e=>e+`
`).join("")),0};A.md5sum=A.sha256sum=n=>(n.error("checksums are not available in the practice lab"),1);A.stat=n=>{let t=0,e=(()=>{let s=n.args.indexOf("-c");return s>=0?n.args[s+1]:null})();for(let s of n.args.filter((r,i)=>r[0]!=="-"&&n.args[i-1]!=="-c")){let r;try{r=n.fs.get(n.sh.cwd,s,!n.args.includes("-L"))}catch(o){n.err(`stat: cannot statx ${z(s)}: ${P[o.code]}
`),t=1;continue}let i=r.t==="d"?4096:re(r.data);if(e){n.out(e.replace(/%([nsaAFUhi])/g,(o,a)=>a==="n"?s:a==="h"?String(r.t==="d"?2+[...r.c.values()].filter(c=>c.t==="d").length:r.nlink||1):a==="i"?String(r.ino||0):a==="s"?String(i):a==="a"?(r.mode&511).toString(8):a==="A"?me(r):a==="F"?r.t==="d"?"directory":r.t==="l"?"symbolic link":i?"regular file":"regular empty file":r.owner===U?U:"root")+`
`);continue}n.out(`  File: ${s}
  Size: ${i}		Type: ${r.t==="d"?"directory":"regular file"}
Access: (${(r.mode&4095).toString(8).padStart(4,"0")}/${me(r)})  Uid: ( ${r.owner===U?"1000/ student":"   0/    root"})
`)}return t};A.file=n=>{for(let t of n.args.filter(e=>e[0]!=="-")){let e=n.fs.tryLget(n.sh.cwd,t);if(e&&e.t==="l"&&!n.args.includes("-L")){n.out(`${t}: ${n.fs.tryGet(n.sh.cwd,t)?"":"broken "}symbolic link to ${e.target}
`);continue}let s=n.fs.tryGet(n.sh.cwd,t);if(!s){n.out(`${t}: cannot open \`${t}' (No such file or directory)
`);continue}if(s.t==="d"){n.out(`${t}: directory
`);continue}let r=s.data;n.out(`${t}: ${r===""?"empty":r.startsWith("#!")&&/bash|sh/.test(r.split(`
`)[0])?"Bourne-Again shell script, ASCII text executable":/^[\x00-\x7f]*$/.test(r)?/\.csv$/.test(t)?"CSV text":"ASCII text":"Unicode text, UTF-8 text"}
`)}return 0};A.du=n=>{let t=q(n,{flags:"shackbm",vals:"d"});if(!t)return 1;let e=i=>t.f.b?i.t==="d"?4096+[...i.c.values()].reduce((o,a)=>o+e(a),0):(i.t==="l",re(i.data)):i.t==="d"?4+[...i.c.values()].reduce((o,a)=>o+e(a),0):i.t==="l"?0:Math.ceil(re(i.data)/4096)*4,s=i=>t.f.b?String(i):t.f.m?String(Math.ceil(i/1024)):t.f.h?i<1024?i+"K":mt(i*1024):String(i),r=0;for(let i of t.rest.length?t.rest:["."]){let o;try{o=n.fs.get(n.sh.cwd,i)}catch(c){n.err(`du: cannot access ${z(i)}: ${P[c.code]}
`),r=1;continue}let a=(c,l,f)=>{if(c.t==="d")for(let u of[...c.c.keys()].sort(xe)){let d=c.c.get(u);(d.t==="d"||t.f.a)&&a(d,l+"/"+u,f+1)}(!t.f.s||f===0)&&(t.f.d===void 0||f<=+t.f.d)&&n.out(`${s(e(c))}	${l}
`)};a(o,i.replace(/\/$/,"")||"/",0)}return r};A.df=n=>{let t=n.args.some(f=>/^-[a-zA-Z]*h/.test(f)),e=n.args.some(f=>/^-[a-zA-Z]*T/.test(f)),s=[["/dev/sda1","ext4",41152736,9214356,29824924,"24%","/"],["tmpfs","tmpfs",4019964,0,4019964,"0%","/dev/shm"],["/dev/sda15","vfat",106858,6186,100672,"6%","/boot/efi"]],r=f=>{if(f*1024===0)return"0";let d=["K","M","G","T"],g=f,p=0;for(;g>=1024&&p<3;)g/=1024,p++;return(g<10?(Math.ceil(g*10)/10).toFixed(1):String(Math.ceil(g)))+d[p]},i=t?["Filesystem",...e?["Type"]:[],"Size","Used","Avail","Use%","Mounted on"]:["Filesystem",...e?["Type"]:[],"1K-blocks","Used","Available","Use%","Mounted on"],o=s.map(f=>[f[0],...e?[f[1]]:[],...t?[r(f[2]),r(f[3]),r(f[4])]:[String(f[2]),String(f[3]),String(f[4])],f[5],f[6]]),a=[i,...o],c=i.length,l=[...Array(c)].map((f,u)=>Math.max(u===0?14:t&&u>=(e?2:1)&&u<=(e?4:3)?5:0,...a.map(d=>d[u].length)));return n.out(a.map(f=>f.map((u,d)=>d===0||d===c-1||e&&d===1?d===c-1?u:u.padEnd(l[d]):u.padStart(l[d])).join(" ")).join(`
`)+`
`),0};A.free=n=>{let t=n.args.some(l=>/^-[a-zA-Z]*h/.test(l)),e=n.args.includes("-m"),s=n.args.includes("-g"),r=[8039928,2154772,3921108,12380,1964048,5605632],i=[2097148,0,2097148],o=l=>{if(l===0)return"0B";let f=["Ki","Mi","Gi","Ti"],u=l,d=0;for(;u>=1024&&d<3;)u/=1024,d++;return(u<10?(Math.round(u*10)/10).toFixed(1):String(Math.round(u)))+f[d]},a=l=>t?o(l):String(e?Math.floor(l/1024):s?Math.floor(l/1048576):l),c=l=>l.map(f=>a(f).padStart(12)).join("");return n.out(`               total        used        free      shared  buff/cache   available
`+"Mem:".padEnd(8)+c(r)+`
`+"Swap:".padEnd(8)+c(i)+`
`),0};var gt=[[1,"?","00:00:02","systemd","root"],[2,"?","00:00:00","kthreadd","root"],[412,"?","00:00:00","systemd-journal","root"],[803,"?","00:00:00","cron","root"],[815,"?","00:00:01","sshd","root"],[1190,"?","00:00:00","systemd","student"],[4200,"pts/0","00:00:00","bash","student"]];A.ps=n=>{let t=n.args.join(" "),e=/(^|\s)-[a-zA-Z]*[eA]|(^|\s)a?ux|(^|\s)aux/.test(t)||/\bax\b/.test(t),s=/-u\s*(\S+)/.exec(t)||/-U\s*(\S+)/.exec(t),r=e?gt:gt.filter(i=>i[1]==="pts/0");return s&&(r=gt.filter(i=>i[4]===s[1])),r=[...r,[4242,"pts/0","00:00:00","ps","student"]],/-[a-zA-Z]*f/.test(t)&&/-[a-zA-Z]*e/.test(t)?(n.out(`UID          PID    PPID  C STIME TTY          TIME CMD
`+r.map(i=>`${i[4].padEnd(8)} ${String(i[0]).padStart(7)} ${String(i[0]===1?0:i[0]===4242?4200:1).padStart(7)}  0 09:45 ${i[1].padEnd(8)} ${i[2]} ${i[3]}`).join(`
`)+`
`),0):/aux/.test(t)?(n.out(`USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
`+r.map(i=>`${i[4].padEnd(8)} ${String(i[0]).padStart(7)}  0.0  0.1  12345  4321 ${i[1].padEnd(8)} Ss   09:45   ${i[2].slice(3)} ${i[3]}`).join(`
`)+`
`),0):(n.out(`    PID TTY          TIME CMD
`+r.map(i=>`${String(i[0]).padStart(7)} ${i[1].padEnd(8)} ${i[2]} ${i[3]}`).join(`
`)+`
`),0)};A.kill=n=>(n.error(`(${n.args[n.args.length-1]||""}) - No such process`),1);A.top=A.htop=A.vi=A.vim=A.nano=A.emacs=n=>(n.error(`${n.name} is interactive and cannot run in the practice lab`),1);A.apt=A["apt-get"]=A.snap=A.pip=A.npm=n=>(n.error("installing packages is not available in the practice lab"),100);A.curl=A.wget=A.ping=A.ssh=A.scp=n=>(n.error("network access is not available in the practice lab"),1);{/* ── Git (simulated, local only) — Saarthi, 10 Dec 2026 ──────────────────────────
   A teaching version of git inside ShellLab: init, config, status, add, rm, mv, commit,
   log, diff, show, branch, checkout / switch, merge (fast-forward, 3-way, conflicts),
   restore, reset, tag, stash, remote / push / pull (simulated, no network).
   The repository lives in <repo>/.git/saarthi.json on the same virtual disk. Commit ids
   are deterministic, so the same steps always give the same state (the grader compares
   file-system state). */
// Linux test cases may carry a "check": commands run after the student's commands; only the
// check's printed output is compared (robust grading for git, files, permissions, …).
var gCk = (s) => { const M = "@@SAARTHI-CHECK@@\n"; s = String(s || ""); const k = s.lastIndexOf(M); return k < 0 ? "" : s.slice(k + M.length); };
const GDB = "saarthi.json", GVER = "git version 2.43.0", GDATE = "Tue Sep 29 10:00:00 2026 +0530";
const gHash = (s) => {
  let out = "", seed = 0x811c9dc5 >>> 0;
  for (let k = 0; k < 5; k++) {
    let h = (seed ^ Math.imul(k + 1, 0x9e3779b1)) >>> 0;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    out += h.toString(16).padStart(8, "0"); seed = h;
  }
  return out;
};
const gS = (h) => String(h || "").slice(0, 7);
const gLines = (s) => { if (!s) return []; const a = String(s).split("\n"); if (a[a.length - 1] === "") a.pop(); return a; };
function gDiffOps(a, b) {
  const n = a.length, m = b.length;
  if (n * m > 250000) return a.map((x) => ["-", x]).concat(b.map((x) => ["+", x]));
  const L = []; for (let i = 0; i <= n; i++) L.push(new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < n && j < m) { if (a[i] === b[j]) { out.push([" ", a[i]]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) out.push(["-", a[i++]]); else out.push(["+", b[j++]]); }
  while (i < n) out.push(["-", a[i++]]); while (j < m) out.push(["+", b[j++]]);
  return out;
}
function gHunks(B, S) {
  const H = []; let bi = 0, cur = null;
  for (const [k, l] of gDiffOps(B, S)) {
    if (k === " ") { if (cur) { H.push(cur); cur = null; } bi++; }
    else { if (!cur) cur = { s: bi, e: bi, lines: [] }; if (k === "-") { bi++; cur.e = bi; } else cur.lines.push(l); }
  }
  if (cur) H.push(cur);
  return H;
}
// Line-based 3-way merge; conflicting regions get <<<<<<< / ======= / >>>>>>> markers.
function gMerge3(b, o, t, lo, lt) {
  const B = gLines(b), O = gLines(o), T = gLines(t);
  const all = gHunks(B, O).map((h) => ({ ...h, side: "o" })).concat(gHunks(B, T).map((h) => ({ ...h, side: "t" }))).sort((x, y) => x.s - y.s || x.e - y.e);
  const out = []; let pos = 0, conflict = false, i = 0;
  while (i < all.length) {
    const grp = [all[i]]; const s = all[i].s; let e = all[i].e; i++;
    while (i < all.length && all[i].s <= e) { grp.push(all[i]); e = Math.max(e, all[i].e); i++; }
    for (; pos < s; pos++) out.push(B[pos]);
    const side = (hs) => { const r = []; let p = s; for (const h of hs) { for (; p < h.s; p++) r.push(B[p]); r.push(...h.lines); p = h.e; } for (; p < e; p++) r.push(B[p]); return r; };
    const go = grp.filter((h) => h.side === "o"), gt = grp.filter((h) => h.side === "t");
    if (!gt.length) out.push(...side(go));
    else if (!go.length) out.push(...side(gt));
    else { const a = side(go), c = side(gt); if (a.join("\n") === c.join("\n")) out.push(...a); else { conflict = true; out.push("<<<<<<< " + lo, ...a, "=======", ...c, ">>>>>>> " + lt); } }
    pos = e;
  }
  for (; pos < B.length; pos++) out.push(B[pos]);
  return { text: out.length ? out.join("\n") + "\n" : "", conflict };
}
function gRootOf(fs, cwd) {
  const parts = fs.norm("/", cwd);
  for (let i = parts.length; i >= 0; i--) {
    const dir = "/" + parts.slice(0, i).join("/");
    const g = fs.tryGet("/", (dir === "/" ? "" : dir) + "/.git");
    if (g && g.t === "d") return dir;
  }
  return null;
}
const gJoin = (root, rel) => (root === "/" ? "" : root) + "/" + rel;
function gLoad(fs, root) { try { return JSON.parse(fs.readFile("/", gJoin(root, ".git/" + GDB))); } catch (e) { return null; } }
function gSave(fs, root, db) {
  fs.writeFile("/", gJoin(root, ".git/" + GDB), JSON.stringify(db));
  fs.writeFile("/", gJoin(root, ".git/HEAD"), db.detached ? db.detached + "\n" : "ref: refs/heads/" + db.head + "\n");
}
function gWork(fs, root) {
  const base = fs.get("/", root === "/" ? "/" : root), m = {};
  const walk = (node, rel) => {
    for (const [name, ch] of node.c) {
      if (!rel && (name === ".git" || (root === "/" && name === ".hdfs"))) continue;
      const p = rel ? rel + "/" + name : name;
      if (ch.t === "d") walk(ch, p); else if (ch.t === "f") m[p] = ch.data;
    }
  };
  walk(base, "");
  return m;
}
function gWrite(fs, root, rel, data) {
  const parts = rel.split("/"); let dir = root === "/" ? "" : root;
  for (const p of parts.slice(0, -1)) { dir += "/" + p; const n = fs.tryGet("/", dir); if (!n) fs.mkdir("/", dir); }
  fs.writeFile("/", gJoin(root, rel), data);
}
function gRemove(fs, root, rel) {
  try { fs.unlink("/", gJoin(root, rel)); } catch (e) { return; }
  const parts = rel.split("/"); parts.pop();
  while (parts.length) { const d = gJoin(root, parts.join("/")); const n = fs.tryGet("/", d); if (n && n.t === "d" && n.c.size === 0) { fs.unlink("/", d); parts.pop(); } else break; }
}
const gHead = (db) => db.detached || db.branches[db.head] || null;
const gTree = (db, h) => (h && db.commits[h] ? db.commits[h].tree : {});
function gResolve(db, ref) {
  if (!ref) return null;
  const m = /^(.*?)((?:[~^]\d*)*)$/.exec(String(ref)); const base = m[1], suf = m[2];
  let h = base === "HEAD" || base === "@" ? gHead(db) : db.branches[base] || (db.tags[base] && db.tags[base].c) || null;
  if (!h && /^[0-9a-f]{4,40}$/.test(base)) { const c = Object.keys(db.commits).filter((k) => k.startsWith(base)); if (c.length === 1) h = c[0]; }
  if (!h) return null;
  const re = /([~^])(\d*)/g; let x;
  while ((x = re.exec(suf))) {
    const k = x[2] === "" ? 1 : parseInt(x[2], 10);
    if (x[1] === "~") { for (let i = 0; i < k && h; i++) h = (db.commits[h].parents || [])[0] || null; }
    else if (k > 0) h = (db.commits[h].parents || [])[k - 1] || null;
    if (!h) return null;
  }
  return h;
}
function gAnc(db, h) { const s = new Set(), st = [h]; while (st.length) { const x = st.pop(); if (!x || s.has(x) || !db.commits[x]) continue; s.add(x); for (const p of db.commits[x].parents || []) st.push(p); } return s; }
function gBase(db, a, b) { const A = gAnc(db, a); let best = null; for (const x of gAnc(db, b)) if (A.has(x) && (!best || db.commits[x].n > db.commits[best].n)) best = x; return best; }
function gChanges(a, b) {
  const add = [], mod = [], del = [];
  for (const p of Object.keys(b)) { if (!(p in a)) add.push(p); else if (a[p] !== b[p]) mod.push(p); }
  for (const p of Object.keys(a)) if (!(p in b)) del.push(p);
  return { add: add.sort(), mod: mod.sort(), del: del.sort(), any: add.length + mod.length + del.length > 0 };
}
function gStat(a, b) {
  let ins = 0, dels = 0; const files = [];
  const c = gChanges(a, b);
  for (const p of [...c.add, ...c.mod, ...c.del].sort()) {
    let i = 0, d = 0; for (const [k] of gDiffOps(gLines(a[p]), gLines(b[p]))) { if (k === "+") i++; else if (k === "-") d++; }
    ins += i; dels += d; files.push({ p, i, d });
  }
  return { files, ins, dels, c };
}
function gStatText(st, withModes) {
  const n = st.files.length; if (!n) return "";
  let s = ` ${n} file${n === 1 ? "" : "s"} changed`;
  if (st.ins) s += `, ${st.ins} insertion${st.ins === 1 ? "" : "s"}(+)`;
  if (st.dels) s += `, ${st.dels} deletion${st.dels === 1 ? "" : "s"}(-)`;
  if (!st.ins && !st.dels) s += ", 0 insertions(+), 0 deletions(-)";
  s += "\n";
  if (withModes) { for (const p of st.c.add) s += ` create mode 100644 ${p}\n`; for (const p of st.c.del) s += ` delete mode 100644 ${p}\n`; }
  return s;
}
function gStatLines(st) {
  const w = Math.max(...st.files.map((f) => f.p.length), 1);
  return st.files.map((f) => ` ${f.p.padEnd(w)} | ${String(f.i + f.d).padStart(2)} ${"+".repeat(Math.min(f.i, 40))}${"-".repeat(Math.min(f.d, 40))}\n`).join("") + gStatText(st, !1);
}
function gUnified(a, b, nameOnly) {
  const c = gChanges(a, b); let out = "";
  for (const p of [...c.add, ...c.mod, ...c.del].sort()) {
    if (nameOnly) { out += p + "\n"; continue; }
    const A = gLines(a[p]), B = gLines(b[p]);
    out += `diff --git a/${p} b/${p}\n`;
    if (!(p in a)) out += "new file mode 100644\n"; else if (!(p in b)) out += "deleted file mode 100644\n";
    out += `--- ${p in a ? "a/" + p : "/dev/null"}\n+++ ${p in b ? "b/" + p : "/dev/null"}\n`;
    out += `@@ -${A.length ? 1 : 0},${A.length} +${B.length ? 1 : 0},${B.length} @@\n`;
    for (const [k, l] of gDiffOps(A, B)) out += k + l + "\n";
  }
  return out;
}
const GHOME = "/home/student/.gitconfig";
function gIni(text) { const o = {}; let sec = ""; for (const raw of String(text || "").split("\n")) { const l = raw.trim(); let m; if ((m = /^\[([^\]\s]+)\]$/.exec(l))) sec = m[1]; else if ((m = /^([\w.-]+)\s*=\s*(.*)$/.exec(l)) && sec) o[sec + "." + m[1]] = m[2]; } return o; }
function gIniText(o) { const by = {}; for (const [k, v] of Object.entries(o)) { const i = k.indexOf("."); const s = k.slice(0, i), n = k.slice(i + 1); (by[s] = by[s] || []).push(`\t${n} = ${v}`); } return Object.entries(by).map(([s, ls]) => `[${s}]\n${ls.join("\n")}\n`).join(""); }
function gGlobal(fs) { try { return gIni(fs.readFile("/", GHOME)); } catch (e) { return {}; } }
function gCfg(fs, db, key) { const v = db && db.config[key]; return v != null ? v : gGlobal(fs)[key]; }
function gRel(fs, cwd, root, p) {
  const abs = fs.str(fs.norm(cwd, p));
  if (root === "/") return abs === "/" ? "" : abs.slice(1);
  if (abs === root) return ""; if (abs.startsWith(root + "/")) return abs.slice(root.length + 1);
  return null;
}
const gMatch = (rel, p) => rel === "" || p === rel || p.startsWith(rel + "/");
function gDirty(db, work) {
  const head = gTree(db, gHead(db)), set = new Set();
  for (const p of new Set([...Object.keys(head), ...Object.keys(db.index)])) { if (db.index[p] !== head[p]) set.add(p); if (p in db.index && work[p] !== db.index[p]) set.add(p); }
  return set;
}
// Moves the working tree and index from tree `from` to tree `to`; refuses when local changes would be lost.
function gSwitchTree(n, fs, root, db, to, what) {
  const from = gTree(db, gHead(db)), work = gWork(fs, root), dirty = gDirty(db, work), c = gChanges(from, to);
  const touched = [...c.add, ...c.mod, ...c.del];
  const lost = touched.filter((p) => dirty.has(p));
  if (lost.length) { n.err(`error: Your local changes to the following files would be overwritten by ${what}:\n${lost.map((p) => "\t" + p).join("\n")}\nPlease commit your changes or stash them before you ${what === "checkout" ? "switch branches" : what}.\nAborting\n`); return !1; }
  const untr = c.add.filter((p) => p in work && !(p in db.index) && work[p] !== to[p]);
  if (untr.length) { n.err(`error: The following untracked working tree files would be overwritten by ${what}:\n${untr.map((p) => "\t" + p).join("\n")}\nPlease move or remove them before you ${what === "checkout" ? "switch branches" : what}.\nAborting\n`); return !1; }
  for (const p of c.del) { gRemove(fs, root, p); delete db.index[p]; }
  for (const p of [...c.add, ...c.mod]) { gWrite(fs, root, p, to[p]); db.index[p] = to[p]; }
  return !0;
}
function gNewCommit(fs, db, tree, parents, msg) {
  db.seq = (db.seq || 0) + 1;
  const author = `${gCfg(fs, db, "user.name") || "student"} <${gCfg(fs, db, "user.email") || "student@saarthi.lab"}>`;
  const h = gHash(JSON.stringify([tree, parents, msg, author, db.seq]));
  db.commits[h] = { tree: { ...tree }, parents, msg, author, n: db.seq };
  return h;
}
function gDecor(db, h) {
  const d = [];
  if (!db.detached && db.branches[db.head] === h) d.push("HEAD -> " + db.head); else if (db.detached === h) d.push("HEAD");
  for (const b of Object.keys(db.branches).sort()) if (db.branches[b] === h && !(b === db.head && !db.detached)) d.push(b);
  for (const [r, v] of Object.entries(db.remoteRefs || {}).sort()) if (v === h) d.push(r);
  for (const t of Object.keys(db.tags).sort()) if (db.tags[t].c === h) d.push("tag: " + t);
  return d.length ? ` (${d.join(", ")})` : "";
}
function gShowCommit(db, h, oneline) {
  const c = db.commits[h];
  if (oneline) return `${gS(h)}${gDecor(db, h)} ${c.msg.split("\n")[0]}\n`;
  let s = `commit ${h}${gDecor(db, h)}\n`;
  if (c.parents.length > 1) s += `Merge: ${c.parents.map(gS).join(" ")}\n`;
  return s + `Author: ${c.author}\nDate:   ${GDATE}\n\n${c.msg.split("\n").map((l) => "    " + l).join("\n")}\n`;
}
const gNoRepo = (n) => (n.err("fatal: not a git repository (or any of the parent directories): .git\n"), 128);
const GHELP = "usage: git [--version] [--help] <command> [<args>]\n\nThese are the git commands available in this practice lab:\n   init, clone, config, status, add, rm, mv, restore, commit, log, show, diff,\n   branch, checkout, switch, merge, reset, tag, stash, remote, push, pull, fetch\n";
A.git = (n) => {
  const fs = n.fs, cwd = n.sh.cwd, quiet = n.args.includes("-q") || n.args.includes("--quiet");
  const args = n.args.filter((a) => a !== "-q" && a !== "--quiet");
  const O = (t) => (quiet ? 0 : n.out(t));
  while (args[0] === "-C" && args[1]) { args.shift(); args.shift(); }
  const cmd = args.shift();
  if (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h") return O(GHELP), cmd ? 0 : 1;
  if (cmd === "--version" || cmd === "version") return O(GVER + "\n"), 0;
  const has = (...f) => f.some((x) => args.includes(x));
  const val = (short, long) => { for (let i = 0; i < args.length; i++) { if ((args[i] === short || args[i] === long) && i + 1 < args.length) return args[i + 1]; if (long && args[i].startsWith(long + "=")) return args[i].slice(long.length + 1); } return null; };
  const pos = (skipVals) => { const r = []; for (let i = 0; i < args.length; i++) { if (args[i] === "--") { r.push(...args.slice(i + 1)); break; } if (args[i].startsWith("-")) { if (skipVals.includes(args[i])) i++; continue; } r.push(args[i]); } return r; };

  if (cmd === "clone") return n.err("fatal: network access is not available in the practice lab — use 'git init' to start a repository\n"), 128;
  if (cmd === "init") {
    const dirArg = pos(["-b", "--initial-branch"])[0];
    const dir = fs.str(fs.norm(cwd, dirArg || "."));
    if (!fs.tryGet("/", dir)) { const parts = fs.norm("/", dir); let d = ""; for (const p of parts) { d += "/" + p; if (!fs.tryGet("/", d)) fs.mkdir("/", d); } }
    const gd = (dir === "/" ? "" : dir) + "/.git";
    if (fs.tryGet("/", gd)) { O(`Reinitialized existing Git repository in ${gd}/\n`); return 0; }
    fs.mkdir("/", gd);
    const head = val("-b", "--initial-branch") || gGlobal(fs)["init.defaultBranch"] || "main";
    const db = { v: 1, head, detached: null, branches: {}, commits: {}, index: {}, config: {}, tags: {}, stash: [], remotes: {}, remoteRefs: {}, merging: null, seq: 0 };
    gSave(fs, dir, db);
    O(`Initialized empty Git repository in ${gd}/\n`);
    return 0;
  }
  if (cmd === "config") {
    const root = gRootOf(fs, cwd), db = root ? gLoad(fs, root) : null;
    const global = has("--global"); const rest = args.filter((a) => !["--global", "--local", "--list", "-l", "--unset", "--get"].includes(a));
    if (has("--list", "-l")) { const all = { ...gGlobal(fs), ...(db && !global ? db.config : {}) }; O(Object.entries(all).map(([k, v]) => `${k}=${v}`).join("\n") + (Object.keys(all).length ? "\n" : "")); return 0; }
    const key = rest[0]; if (!key) return n.err("usage: git config [--global] <name> [<value>]\n"), 129;
    if (!/^[\w-]+\.[\w.-]+$/.test(key)) return n.err(`error: invalid key: ${key}\n`), 1;
    const useGlobal = global || !db;
    if (has("--unset")) { if (useGlobal) { const g = gGlobal(fs); delete g[key]; fs.writeFile("/", GHOME, gIniText(g)); } else { delete db.config[key]; gSave(fs, root, db); } return 0; }
    if (rest.length < 2) { const v = useGlobal ? gGlobal(fs)[key] : gCfg(fs, db, key); if (v == null) return 1; O(v + "\n"); return 0; }
    const value = rest.slice(1).join(" ");
    if (useGlobal) { const g = gGlobal(fs); g[key] = value; fs.writeFile("/", GHOME, gIniText(g)); } else { db.config[key] = value; gSave(fs, root, db); }
    return 0;
  }

  const root = gRootOf(fs, cwd); if (!root) return gNoRepo(n);
  const db = gLoad(fs, root); if (!db) return n.err("fatal: the repository data is damaged — run 'rm -rf .git' and 'git init' again\n"), 128;
  const done = (code) => (gSave(fs, root, db), code);
  const head = gHead(db), headTree = gTree(db, head);
  const rel = (p) => gRel(fs, cwd, root, p);
  const branchLine = () => db.detached ? `HEAD detached at ${gS(db.detached)}\n` : `On branch ${db.head}\n`;

  switch (cmd) {
    case "status": {
      const work = gWork(fs, root), short = has("-s", "--short");
      const staged = gChanges(headTree, db.index), unst = gChanges(Object.fromEntries(Object.keys(db.index).map((p) => [p, db.index[p]])), Object.fromEntries(Object.keys(db.index).filter((p) => p in work).map((p) => [p, work[p]])));
      const unDel = Object.keys(db.index).filter((p) => !(p in work)).sort();
      const untracked = Object.keys(work).filter((p) => !(p in db.index)).sort();
      const conflicts = db.merging ? db.merging.conflicts : [];
      if (short) {
        const rows = {};
        for (const p of staged.add) rows[p] = "A "; for (const p of staged.mod) rows[p] = "M "; for (const p of staged.del) rows[p] = "D ";
        for (const p of unst.mod) rows[p] = (rows[p] || " ")[0] + "M"; for (const p of unDel) rows[p] = (rows[p] || " ")[0] + "D";
        for (const p of conflicts) rows[p] = "UU";
        let s = ""; for (const p of Object.keys(rows).sort()) s += `${rows[p]} ${p}\n`; for (const p of untracked) s += `?? ${p}\n`;
        O(s); return 0;
      }
      let s = branchLine();
      if (!head) s += "\nNo commits yet\n";
      if (db.merging) s += conflicts.length ? `You have unmerged paths.\n  (fix conflicts and run "git commit")\n  (use "git merge --abort" to abort the merge)\n\nUnmerged paths:\n  (use "git add <file>..." to mark resolution)\n${conflicts.map((p) => `\tboth modified:   ${p}\n`).join("")}` : `\nAll conflicts fixed but you are still merging.\n  (use "git commit" to conclude merge)\n`;
      const st = [...staged.add.map((p) => ["new file", p]), ...staged.mod.map((p) => ["modified", p]), ...staged.del.map((p) => ["deleted", p])].filter(([, p]) => !conflicts.includes(p)).sort((a, b) => a[1].localeCompare(b[1]));
      if (st.length) s += `\nChanges to be committed:\n  (use "git ${head ? "restore --staged" : "rm --cached"} <file>..." to unstage)\n${st.map(([k, p]) => `\t${(k + ":").padEnd(12)}${p}\n`).join("")}`;
      const us = [...unst.mod.map((p) => ["modified", p]), ...unDel.map((p) => ["deleted", p])].filter(([, p]) => !conflicts.includes(p)).sort((a, b) => a[1].localeCompare(b[1]));
      if (us.length) s += `\nChanges not staged for commit:\n  (use "git add${unDel.length ? "/rm" : ""} <file>..." to update what will be committed)\n  (use "git restore <file>..." to discard changes in working directory)\n${us.map(([k, p]) => `\t${(k + ":").padEnd(12)}${p}\n`).join("")}`;
      if (untracked.length) s += `\nUntracked files:\n  (use "git add <file>..." to include in what will be committed)\n${untracked.map((p) => `\t${p}\n`).join("")}`;
      if (!st.length && !us.length && !conflicts.length) {
        if (untracked.length) s += `\nnothing added to commit but untracked files present (use "git add" to track)\n`;
        else s += head ? "nothing to commit, working tree clean\n" : `\nnothing to commit (create/copy files and use "git add" to track)\n`;
      } else if (!st.length && us.length && !conflicts.length) s += `\nno changes added to commit (use "git add" and/or "git commit -a")\n`;
      O(s); return 0;
    }
    case "add": {
      const work = gWork(fs, root), all = has("-A", "--all") ; const specs = pos([]);
      if (!specs.length && !all) return n.err("Nothing specified, nothing added.\nhint: Maybe you wanted to say 'git add .'?\n"), 0;
      const rels = all && !specs.length ? [""] : specs.map(rel);
      for (let k = 0; k < rels.length; k++) {
        const r = rels[k]; if (r === null) return n.err(`fatal: ${specs[k]}: '${specs[k]}' is outside repository at '${root}'\n`), 128;
        const hit = [...new Set([...Object.keys(work), ...Object.keys(db.index)])].filter((p) => gMatch(r, p));
        if (!hit.length) return n.err(`fatal: pathspec '${specs[k]}' did not match any files\n`), 128;
        for (const p of hit) { if (p in work) db.index[p] = work[p]; else delete db.index[p]; if (db.merging) db.merging.conflicts = db.merging.conflicts.filter((x) => x !== p); }
      }
      return done(0);
    }
    case "rm": {
      const cached = has("--cached"), rec = has("-r"), specs = pos([]);
      if (!specs.length) return n.err("usage: git rm [--cached] [-r] <file>...\n"), 129;
      for (const sp of specs) {
        const r = rel(sp), hit = Object.keys(db.index).filter((p) => r !== null && gMatch(r, p));
        if (!hit.length) return n.err(`fatal: pathspec '${sp}' did not match any files\n`), 128;
        if (hit.length > 1 || (hit[0] !== r && !rec)) { if (!rec) return n.err(`fatal: not removing '${sp}' recursively without -r\n`), 128; }
        for (const p of hit) { delete db.index[p]; if (!cached) gRemove(fs, root, p); O(`rm '${p}'\n`); }
      }
      return done(0);
    }
    case "mv": {
      const [a, b] = pos([]); if (!a || !b) return n.err("usage: git mv <source> <destination>\n"), 129;
      const ra = rel(a); let rb = rel(b); if (ra === null || rb === null) return n.err("fatal: bad source or destination\n"), 128;
      if (!(ra in db.index)) return n.err(`fatal: not under version control, source=${a}, destination=${b}\n`), 128;
      const dn = fs.tryGet("/", gJoin(root, rb)); if (dn && dn.t === "d") rb = rb + "/" + ra.split("/").pop();
      const work = gWork(fs, root); gWrite(fs, root, rb, work[ra] ?? db.index[ra]); gRemove(fs, root, ra);
      db.index[rb] = db.index[ra]; delete db.index[ra];
      return done(0);
    }
    case "commit": {
      const msgs = []; for (let i = 0; i < args.length; i++) { if ((args[i] === "-m" || args[i] === "--message" || args[i] === "-am" || args[i] === "-ma") && i + 1 < args.length) msgs.push(args[++i]); else if (args[i].startsWith("--message=")) msgs.push(args[i].slice(10)); }
      const all = has("-a", "--all", "-am", "-ma"), amend = has("--amend"), allowEmpty = has("--allow-empty");
      if (db.merging && db.merging.conflicts.length) return n.err("error: Committing is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use 'git add <file>'\nhint: as appropriate to mark resolution and make a commit.\nfatal: Exiting because of an unresolved conflict.\n"), 128;
      if (all) { const work = gWork(fs, root); for (const p of Object.keys(db.index)) { if (p in work) db.index[p] = work[p]; else delete db.index[p]; } }
      let msg = msgs.join("\n\n");
      if (!msg && db.merging) msg = db.merging.msg;
      if (!msg && amend && head) msg = db.commits[head].msg;
      if (!msg) return n.err("error: there is no text editor in the practice lab — use: git commit -m \"your message\"\n"), 1;
      const base = amend && head ? gTree(db, (db.commits[head].parents || [])[0]) : headTree;
      if (!amend && !allowEmpty && !db.merging && !gChanges(headTree, db.index).any) {
        const work = gWork(fs, root), untr = Object.keys(work).some((p) => !(p in db.index)), mod = Object.keys(db.index).some((p) => work[p] !== db.index[p]);
        O(branchLine() + (mod ? "Changes not staged for commit — use \"git add\" first\nno changes added to commit (use \"git add\" and/or \"git commit -a\")\n" : untr ? "nothing added to commit but untracked files present (use \"git add\" to track)\n" : head ? "nothing to commit, working tree clean\n" : "\nNo commits yet\n\nnothing to commit (create/copy files and use \"git add\" to track)\n"));
        return 1;
      }
      if (amend && !head) return n.err("fatal: You have nothing to amend.\n"), 128;
      const parents = amend ? [...db.commits[head].parents] : db.merging ? [head, db.merging.theirs] : head ? [head] : [];
      const h = gNewCommit(fs, db, db.index, parents, msg);
      if (db.detached) db.detached = h; else db.branches[db.head] = h;
      const root1 = !parents.length;
      O(`[${db.detached ? "detached HEAD" : db.head}${root1 ? " (root-commit)" : ""} ${gS(h)}] ${msg.split("\n")[0]}\n` + gStatText(gStat(base, db.index), !0));
      db.merging = null;
      return done(0);
    }
    case "log": {
      if (!head && !has("--all")) return n.err(`fatal: your current branch '${db.head}' does not have any commits yet\n`), 128;
      const oneline = has("--oneline"); let max = parseInt(val("-n", "--max-count") || "0", 10) || 0;
      for (const a of args) { const m = /^-(\d+)$/.exec(a); if (m) max = parseInt(m[1], 10); }
      const refs = pos(["-n", "--max-count"]); let starts = refs.length ? refs.map((r) => gResolve(db, r)) : [head];
      if (has("--all")) starts = [...Object.values(db.branches), ...(head ? [head] : [])];
      if (starts.some((x) => !x)) return n.err(`fatal: ambiguous argument '${refs[starts.indexOf(null)]}': unknown revision or path not in the working tree.\n`), 128;
      const set = new Set(); for (const s of starts) for (const x of gAnc(db, s)) set.add(x);
      let list = [...set].sort((a, b) => db.commits[b].n - db.commits[a].n); if (max) list = list.slice(0, max);
      const graph = has("--graph");
      O(list.map((h) => { const t = gShowCommit(db, h, oneline); return graph ? t.split("\n").map((l, i) => (l === "" && i > 0 ? l : (i === 0 ? "* " : "| ") + l)).join("\n") : t; }).join(oneline ? "" : "\n"));
      return 0;
    }
    case "show": {
      const r = pos([])[0] || "HEAD", h = gResolve(db, r);
      if (!h) return n.err(`fatal: ambiguous argument '${r}': unknown revision or path not in the working tree.\n`), 128;
      const c = db.commits[h], before = gTree(db, c.parents[0]);
      O(gShowCommit(db, h, !1) + "\n" + (has("--stat") ? gStatLines(gStat(before, c.tree)) : gUnified(before, c.tree, has("--name-only"))));
      return 0;
    }
    case "diff": {
      const work = gWork(fs, root), staged = has("--staged", "--cached"), refs = pos([]).map((r) => [r, gResolve(db, r)]);
      let a, b;
      if (refs.length >= 2) { if (!refs[0][1] || !refs[1][1]) return n.err("fatal: bad revision\n"), 128; a = gTree(db, refs[0][1]); b = gTree(db, refs[1][1]); }
      else if (refs.length === 1 && refs[0][1]) { a = gTree(db, refs[0][1]); b = staged ? db.index : Object.fromEntries(Object.keys({ ...db.index, ...a }).filter((p) => p in work).map((p) => [p, work[p]])); }
      else if (staged) { a = headTree; b = db.index; }
      else { a = db.index; b = Object.fromEntries(Object.keys(db.index).filter((p) => p in work).map((p) => [p, work[p]])); }
      const filt = refs.length === 1 && !refs[0][1] ? rel(refs[0][0]) : null;
      if (filt !== null) { const f = (o) => Object.fromEntries(Object.entries(o).filter(([p]) => gMatch(filt, p))); a = f(a); b = f(b); }
      O(has("--stat") ? (gChanges(a, b).any ? gStatLines(gStat(a, b)) : "") : gUnified(a, b, has("--name-only")));
      return 0;
    }
    case "branch": {
      const del = has("-d", "--delete"), force = has("-D"), mv = has("-m", "-M"), listAll = has("-a", "--all"), verbose = has("-v", "-vv");
      if (has("--show-current")) return O(db.detached ? "" : db.head + "\n"), 0;
      const names = pos([]);
      if (del || force) {
        if (!names.length) return n.err("fatal: branch name required\n"), 128;
        for (const b of names) {
          if (!(b in db.branches)) return n.err(`error: branch '${b}' not found\n`), 1;
          if (b === db.head && !db.detached) return n.err(`error: Cannot delete branch '${b}' checked out at '${root}'\n`), 1;
          if (!force && head && !gAnc(db, head).has(db.branches[b])) return n.err(`error: The branch '${b}' is not fully merged.\nhint: If you are sure you want to delete it, run 'git branch -D ${b}'\n`), 1;
          O(`Deleted branch ${b} (was ${gS(db.branches[b])}).\n`); delete db.branches[b];
        }
        return done(0);
      }
      if (mv) {
        const [o, nn] = names.length >= 2 ? names : [db.head, names[0]];
        if (!nn) return n.err("fatal: branch name required\n"), 128;
        if (nn in db.branches && !has("-M")) return n.err(`fatal: a branch named '${nn}' already exists\n`), 128;
        if (o in db.branches) { db.branches[nn] = db.branches[o]; delete db.branches[o]; } else if (o !== db.head) return n.err(`error: refname refs/heads/${o} not found\n`), 1;
        if (db.head === o) db.head = nn;
        return done(0);
      }
      if (!names.length) {
        let s = ""; if (db.detached) s += `* (HEAD detached at ${gS(db.detached)})\n`;
        for (const b of Object.keys(db.branches).sort()) s += `${b === db.head && !db.detached ? "* " : "  "}${b}${verbose ? " " + gS(db.branches[b]) + " " + db.commits[db.branches[b]].msg.split("\n")[0] : ""}\n`;
        if (listAll) for (const r of Object.keys(db.remoteRefs).sort()) s += `  remotes/${r}\n`;
        O(s); return 0;
      }
      const [nb, start] = names;
      if (!/^[\w][\w./-]*$/.test(nb) || nb.includes("..")) return n.err(`fatal: '${nb}' is not a valid branch name\n`), 128;
      if (nb in db.branches) return n.err(`fatal: a branch named '${nb}' already exists\n`), 128;
      const at = start ? gResolve(db, start) : head;
      if (!at) return n.err(`fatal: not a valid object name: '${start || db.head}'\n`), 128;
      db.branches[nb] = at;
      return done(0);
    }
    case "checkout": case "switch": {
      const isSwitch = cmd === "switch", create = val(isSwitch ? "-c" : "-b", isSwitch ? "--create" : null) || val(isSwitch ? "-C" : "-B", null);
      const ddash = args.indexOf("--"), names = pos(["-b", "-B", "-c", "-C", "--create"]);
      if (!isSwitch && (ddash >= 0 || (names.length && !create && !(names[0] in db.branches) && !gResolve(db, names[0])))) {
        // git checkout [--] <file>...: discard changes from the index
        const specs = ddash >= 0 ? args.slice(ddash + 1) : names;
        for (const sp of specs) { const r = rel(sp), hit = Object.keys(db.index).filter((p) => r !== null && gMatch(r, p)); if (!hit.length) return n.err(`error: pathspec '${sp}' did not match any file(s) known to git\n`), 1; for (const p of hit) gWrite(fs, root, p, db.index[p]); }
        return 0;
      }
      if (create) {
        if (create in db.branches && !val(isSwitch ? "-C" : "-B", null)) return n.err(`fatal: a branch named '${create}' already exists\n`), 128;
        const at = names[0] ? gResolve(db, names[0]) : head;
        if (names[0] && !at) return n.err(`fatal: '${names[0]}' is not a commit and a branch '${create}' cannot be created from it\n`), 128;
        if (at && at !== head && !gSwitchTree(n, fs, root, db, gTree(db, at), "checkout")) return 1;
        if (at) db.branches[create] = at; else delete db.branches[create];
        db.head = create; db.detached = null;
        n.err(`Switched to a new branch '${create}'\n`);
        return done(0);
      }
      const target = names[0]; if (!target) return n.err(isSwitch ? "fatal: missing branch or commit argument\n" : "fatal: you must specify a branch to checkout\n"), 128;
      if (target in db.branches) {
        if (target === db.head && !db.detached) return n.err(`Already on '${target}'\n`), 0;
        if (!gSwitchTree(n, fs, root, db, gTree(db, db.branches[target]), "checkout")) return 1;
        db.head = target; db.detached = null; n.err(`Switched to branch '${target}'\n`); return done(0);
      }
      const h = gResolve(db, target);
      if (!h) return n.err(isSwitch ? `fatal: invalid reference: ${target}\n` : `error: pathspec '${target}' did not match any file(s) known to git\n`), isSwitch ? 128 : 1;
      if (isSwitch && !has("--detach", "-d")) return n.err(`fatal: a branch is expected, got commit '${target}'\nhint: If you want to detach HEAD at the commit, try again with the --detach option.\n`), 128;
      if (!gSwitchTree(n, fs, root, db, gTree(db, h), "checkout")) return 1;
      db.detached = h;
      n.err(`Note: switching to '${target}'.\n\nYou are in 'detached HEAD' state. You can look around, make experimental\nchanges and commit them. Switch back with: git switch ${db.head}\n\nHEAD is now at ${gS(h)} ${db.commits[h].msg.split("\n")[0]}\n`);
      return done(0);
    }
    case "merge": {
      if (has("--abort")) {
        if (!db.merging) return n.err("fatal: There is no merge to abort (MERGE_HEAD missing).\n"), 128;
        const work = gWork(fs, root);
        for (const p of new Set([...Object.keys(work), ...Object.keys(db.index), ...Object.keys(headTree)])) { if (p in headTree) { gWrite(fs, root, p, headTree[p]); db.index[p] = headTree[p]; } else if (p in db.index) { gRemove(fs, root, p); delete db.index[p]; } }
        db.merging = null; return done(0);
      }
      if (db.merging) return n.err("error: Merging is not possible because you have unmerged files.\nfatal: Exiting because of an unresolved conflict.\n"), 128;
      const name = pos(["-m"])[0]; if (!name) return n.err("fatal: No remote for the current branch.\n"), 128;
      const theirs = gResolve(db, name); if (!theirs) return n.err(`merge: ${name} - not something we can merge\n`), 1;
      if (!head) return n.err("fatal: your current branch has no commits yet — commit something first\n"), 128;
      if (gAnc(db, head).has(theirs)) return O("Already up to date.\n"), 0;
      const label = db.branches[name] ? name : gS(theirs);
      if (gAnc(db, theirs).has(head) && !has("--no-ff")) {
        const st = gStat(headTree, gTree(db, theirs));
        if (!gSwitchTree(n, fs, root, db, gTree(db, theirs), "merge")) return 1;
        if (db.detached) db.detached = theirs; else db.branches[db.head] = theirs;
        O(`Updating ${gS(head)}..${gS(theirs)}\nFast-forward\n` + gStatLines(st));
        return done(0);
      }
      const bse = gBase(db, head, theirs), B = gTree(db, bse), OT = headTree, T = gTree(db, theirs), out = {}, conflicts = [], notes = [];
      for (const p of [...new Set([...Object.keys(B), ...Object.keys(OT), ...Object.keys(T)])].sort()) {
        const b = B[p], o = OT[p], t = T[p];
        if (o === t) { if (o !== undefined) out[p] = o; continue; }
        if (o === b) { if (t !== undefined) out[p] = t; continue; }
        if (t === b) { if (o !== undefined) out[p] = o; continue; }
        if (o === undefined || t === undefined) { out[p] = o !== undefined ? o : t; conflicts.push(p); notes.push(`CONFLICT (modify/delete): ${p} deleted in ${o === undefined ? "HEAD" : label} and modified in ${o === undefined ? label : "HEAD"}.`); continue; }
        notes.push(`Auto-merging ${p}`);
        const m = gMerge3(b || "", o, t, "HEAD", label);
        out[p] = m.text; if (m.conflict) { conflicts.push(p); notes.push(`CONFLICT (content): Merge conflict in ${p}`); }
      }
      const work = gWork(fs, root), dirty = gDirty(db, work), touched = Object.keys(gChanges(OT, out)).length ? [...gChanges(OT, out).add, ...gChanges(OT, out).mod, ...gChanges(OT, out).del] : [];
      const lost = touched.filter((p) => dirty.has(p));
      if (lost.length) return n.err(`error: Your local changes to the following files would be overwritten by merge:\n${lost.map((p) => "\t" + p).join("\n")}\nPlease commit your changes or stash them before you merge.\nAborting\n`), 1;
      const ch = gChanges(OT, out);
      for (const p of ch.del) { gRemove(fs, root, p); delete db.index[p]; }
      for (const p of [...ch.add, ...ch.mod]) { gWrite(fs, root, p, out[p]); if (!conflicts.includes(p)) db.index[p] = out[p]; }
      const msg = val("-m", "--message") || `Merge branch '${label}'${db.detached || db.head === "main" || db.head === "master" ? "" : " into " + db.head}`;
      if (conflicts.length) {
        db.merging = { theirs, conflicts, msg };
        O(notes.join("\n") + "\nAutomatic merge failed; fix conflicts and then commit the result.\n");
        return done(1);
      }
      const h = gNewCommit(fs, db, out, [head, theirs], msg);
      if (db.detached) db.detached = h; else db.branches[db.head] = h;
      O((notes.length ? notes.join("\n") + "\n" : "") + "Merge made by the 'ort' strategy.\n" + (ch.any ? gStatLines(gStat(OT, out)) : ""));
      return done(0);
    }
    case "restore": {
      const stagedOnly = has("--staged", "-S"), worktree = has("--worktree", "-W") || !stagedOnly, src = val("-s", "--source");
      const specs = pos(["-s", "--source"]); if (!specs.length) return n.err("fatal: you must specify path(s) to restore\n"), 128;
      const srcTree = src ? gTree(db, gResolve(db, src)) : null; if (src && !gResolve(db, src)) return n.err(`fatal: could not resolve ${src}\n`), 128;
      for (const sp of specs) {
        const r = rel(sp), pool = new Set([...Object.keys(db.index), ...Object.keys(headTree), ...Object.keys(srcTree || {})]), hit = [...pool].filter((p) => r !== null && gMatch(r, p));
        if (!hit.length) return n.err(`error: pathspec '${sp}' did not match any file(s) known to git\n`), 1;
        for (const p of hit) {
          if (stagedOnly) { const from = srcTree || headTree; if (p in from) db.index[p] = from[p]; else delete db.index[p]; }
          if (worktree && !stagedOnly) { const from = srcTree || db.index; if (p in from) gWrite(fs, root, p, from[p]); else gRemove(fs, root, p); }
          else if (worktree && stagedOnly && has("--worktree", "-W")) { const from = srcTree || headTree; if (p in from) gWrite(fs, root, p, from[p]); else gRemove(fs, root, p); }
        }
      }
      return done(0);
    }
    case "reset": {
      const mode = has("--hard") ? "hard" : has("--soft") ? "soft" : "mixed", list = pos([]);
      const asRef = list.length && gResolve(db, list[0]);
      if (list.length && !asRef && mode === "mixed") {   // git reset <file>: unstage
        for (const sp of list) { const r = rel(sp); for (const p of Object.keys({ ...db.index, ...headTree }).filter((x) => r !== null && gMatch(r, x))) { if (p in headTree) db.index[p] = headTree[p]; else delete db.index[p]; } }
        return done(0);
      }
      if (list.length && !asRef) return n.err(`fatal: ambiguous argument '${list[0]}': unknown revision or path not in the working tree.\n`), 128;
      const to = asRef || head; if (!to) return done(0);
      const tree = gTree(db, to), work = gWork(fs, root);
      if (mode === "hard") {
        for (const p of new Set([...Object.keys(db.index), ...Object.keys(headTree)])) if (!(p in tree)) gRemove(fs, root, p);
        for (const p of Object.keys(tree)) if (work[p] !== tree[p]) gWrite(fs, root, p, tree[p]);
      }
      if (mode !== "soft") db.index = { ...tree };
      if (db.detached) db.detached = to; else db.branches[db.head] = to;
      db.merging = null;
      if (mode === "hard") O(`HEAD is now at ${gS(to)} ${db.commits[to].msg.split("\n")[0]}\n`);
      else if (mode === "mixed") { const w2 = gWork(fs, root), ch = gChanges(db.index, Object.fromEntries(Object.keys(db.index).filter((p) => p in w2).map((p) => [p, w2[p]]))), dl = Object.keys(db.index).filter((p) => !(p in w2)); const rows = [...ch.mod.map((p) => "M\t" + p), ...dl.map((p) => "D\t" + p)].sort((a, b) => a.slice(2).localeCompare(b.slice(2))); if (rows.length) O("Unstaged changes after reset:\n" + rows.join("\n") + "\n"); }
      return done(0);
    }
    case "tag": {
      const del = has("-d", "--delete"), names = pos(["-m", "-a"]), msg = val("-m", "--message");
      const ann = val("-a", null);
      const list = names.length ? names : ann ? [ann] : [];
      if (del) { for (const t of list) { if (!db.tags[t]) return n.err(`error: tag '${t}' not found.\n`), 1; O(`Deleted tag '${t}' (was ${gS(db.tags[t].c)})\n`); delete db.tags[t]; } return done(0); }
      if (!list.length) return O(Object.keys(db.tags).sort().map((t) => t + "\n").join("")), 0;
      const t = list[0], at = list[1] ? gResolve(db, list[1]) : head;
      if (!at) return n.err(`fatal: Failed to resolve '${list[1] || "HEAD"}' as a valid ref.\n`), 128;
      if (db.tags[t]) return n.err(`fatal: tag '${t}' already exists\n`), 128;
      db.tags[t] = { c: at, msg: msg || null };
      return done(0);
    }
    case "stash": {
      const sub = args[0] && !args[0].startsWith("-") ? args[0] : "push";
      if (sub === "list") return O(db.stash.map((s, i) => `stash@{${i}}: ${s.label}\n`).join("")), 0;
      if (sub === "push" || sub === "save") {
        const work = gWork(fs, root), dirty = gDirty(db, work);
        if (!dirty.size) return O("No local changes to save\n"), 0;
        if (!head) return n.err("You do not have the initial commit yet\n"), 1;
        const m = val("-m", "--message");
        const label = m ? `On ${db.head}: ${m}` : `WIP on ${db.detached ? "(no branch)" : db.head}: ${gS(head)} ${db.commits[head].msg.split("\n")[0]}`;
        const wk = {}; for (const p of dirty) wk[p] = p in work ? work[p] : null;
        db.stash.unshift({ label, index: { ...db.index }, work: wk });
        for (const p of dirty) { if (p in headTree) gWrite(fs, root, p, headTree[p]); else gRemove(fs, root, p); }
        db.index = { ...headTree };
        O(`Saved working directory and index state ${label}\n`);
        return done(0);
      }
      if (sub === "pop" || sub === "apply" || sub === "drop") {
        if (!db.stash.length) return n.err("No stash entries found.\n"), 1;
        const s = db.stash[0];
        if (sub !== "drop") { for (const [p, v] of Object.entries(s.work)) { if (v === null) gRemove(fs, root, p); else gWrite(fs, root, p, v); } for (const [p, v] of Object.entries(s.index)) db.index[p] = v; for (const p of Object.keys(db.index)) if (!(p in s.index) && !(p in s.work)) { /* keep */ } }
        if (sub !== "apply") { db.stash.shift(); O(`Dropped refs/stash@{0}\n`); }
        return done(0);
      }
      if (sub === "clear") { db.stash = []; return done(0); }
      return n.err(`error: unknown subcommand: ${sub}\n`), 129;
    }
    case "remote": {
      const sub = args[0];
      if (!sub || sub === "-v") return O(Object.entries(db.remotes).map(([k, u]) => sub === "-v" ? `${k}\t${u} (fetch)\n${k}\t${u} (push)\n` : k + "\n").join("")), 0;
      if (sub === "add") { const [nm, url] = args.slice(1); if (!nm || !url) return n.err("usage: git remote add <name> <url>\n"), 129; if (db.remotes[nm]) return n.err(`error: remote ${nm} already exists.\n`), 3; db.remotes[nm] = url; return done(0); }
      if (sub === "remove" || sub === "rm") { const nm = args[1]; if (!db.remotes[nm]) return n.err(`error: No such remote: '${nm}'\n`), 2; delete db.remotes[nm]; for (const r of Object.keys(db.remoteRefs)) if (r.startsWith(nm + "/")) delete db.remoteRefs[r]; return done(0); }
      if (sub === "set-url") { const [nm, url] = args.slice(1); if (!db.remotes[nm]) return n.err(`error: No such remote '${nm}'\n`), 2; db.remotes[nm] = url; return done(0); }
      return n.err(`error: unknown subcommand: ${sub}\n`), 129;
    }
    case "push": {
      const p = pos([]), remote = p[0] || Object.keys(db.remotes)[0], br = (p[1] || (db.detached ? "" : db.head)).replace(/^HEAD$/, db.head);
      if (!remote) return n.err("fatal: No configured push destination.\nEither specify the URL from the command-line or configure a remote repository using\n\n    git remote add <name> <url>\n"), 128;
      if (!db.remotes[remote]) return n.err(`fatal: '${remote}' does not appear to be a git repository\n`), 128;
      const h = db.branches[br]; if (!h) return n.err(`error: src refspec ${br} does not match any\n`), 1;
      const key = remote + "/" + br, old = db.remoteRefs[key];
      if (old && old !== h && !gAnc(db, h).has(old) && !has("-f", "--force")) return n.err(` ! [rejected]        ${br} -> ${br} (non-fast-forward)\nerror: failed to push some refs to '${db.remotes[remote]}'\n`), 1;
      db.remoteRefs[key] = h;
      n.err(`To ${db.remotes[remote]}\n${old === h ? "Everything up-to-date" : old ? `   ${gS(old)}..${gS(h)}  ${br} -> ${br}` : ` * [new branch]      ${br} -> ${br}`}\n` + (has("-u", "--set-upstream") ? `branch '${br}' set up to track '${key}'.\n` : "") + "(simulated push — nothing leaves the practice lab)\n");
      return done(0);
    }
    case "pull": case "fetch": {
      if (!Object.keys(db.remotes).length) return n.err("fatal: No remote repository specified.\n"), 128;
      O(cmd === "pull" ? "Already up to date.\n" : ""); return 0;
    }
    default:
      n.err(`git: '${cmd}' is not a git command in this practice lab. See 'git --help'.\n`);
      return 1;
  }
};
}var yt="SAARTHI-ARCHIVE ";function Zt(n,t,e,s,r){let i=n.openWrite(t,e,!1);return i.data=yt+s+`
`+r.map(o=>JSON.stringify([o.t,o.name,o.mode,o.t==="d"?"":o.data])+`
`).join(""),i.am=r.map(o=>o.mt),i}function $t(n,t,e){let s=n.get(t,e);if(s.t==="d")throw new j("EISDIR",e);let r=n.readFile(t,e);if(!r.startsWith(yt))return null;let i=r.indexOf(`
`),o=r.slice(yt.length,i),a=r.slice(i+1).split(`
`).filter(Boolean).map((c,l)=>{let[f,u,d,g]=JSON.parse(c);return{t:f,name:u,mode:d,data:g,mt:s.am&&s.am[l]!=null?s.am[l]:s.mt}});return{kind:o,entries:a}}function Ht(n,t,e){let s=n.fs,r=n.sh.cwd,i=t.replace(/^\/+/,"").replace(/\/+$/,"").replace(/^\.\/(?=.)/,c=>c),o=s.get(r,t,!0),a=(c,l)=>{if(n.step(),c.t==="d"){e.push({t:"d",name:l+"/",mode:c.mode&4095,mt:c.mt});for(let f of[...c.c.keys()].sort(xe))a(c.c.get(f),(l==="."?".":l)+"/"+f)}else c.t==="l"?e.push({t:"l",name:l,mode:511,data:c.target,mt:c.mt}):e.push({t:"f",name:l,mode:c.mode&4095,data:c.data,mt:c.mt})};a(o,i||".")}function Yt(n,t,e,s){let r=n.fs,i=n.sh.cwd,o=(e?e.replace(/\/+$/,"")+"/":"")+t.name.replace(/\/+$/,""),a=r.norm(i,o),c="";for(let u of a.slice(0,-1))c+="/"+u,r.tryGet("/",c)||r.mkdir("/",c);let l=r.tryLget(i,o);if(t.t==="d"){let u=l&&l.t==="d"?l:null;u||(l&&r.unlink(i,o),u=r.mkdir(i,o)),u.mode=s?t.mode:t.mode&~r.umask,u.mt=t.mt;return}if(l){if(l.t==="d")throw new j("EISDIR",o);r.unlink(i,o)}if(t.t==="l"){let u=r.symlink(t.data,i,o);u.mt=t.mt;return}let f=r.openWrite(i,o,!1);f.data=t.data,f.mode=s?t.mode:t.mode&~r.umask,f.mt=t.mt}var Xt=(n,t)=>{let e=new Date(n.timeOf({mt:t}).getTime()+198e5),s=r=>String(r).padStart(2,"0");return`${e.getUTCFullYear()}-${s(e.getUTCMonth()+1)}-${s(e.getUTCDate())} ${s(e.getUTCHours())}:${s(e.getUTCMinutes())}`},kt=(n,t)=>!n.length||n.some(e=>{e=e.replace(/\/+$/,"");let s=t.replace(/\/+$/,"");return s===e||s.startsWith(e+"/")});A.tar=n=>{let t=n.fs,e=n.args.slice();e.length&&e[0][0]!=="-"&&/^[cxtrvzjfpk]+$/.test(e[0])&&(e[0]="-"+e[0]);let s=null,r=null,i=!1,o=!1,a=!1,c=null,l=[],f=[];for(let g=0;g<e.length;g++){let p=e[g];if(p.startsWith("--")){let[h,m]=p.slice(2).split(/=(.*)/s);if(h==="create")s="c";else if(h==="extract"||h==="get")s="x";else if(h==="list")s="t";else if(h==="file")r=m??e[++g];else if(h==="verbose")i=!0;else if(h==="gzip"||h==="gunzip"||h==="bzip2"||h==="xz")o=!0;else if(h==="directory")c=m??e[++g],l.push({C:c});else if(h==="exclude")f.push(Ue(m??e[++g]));else if(h==="preserve-permissions")a=!0;else return n.error(`unrecognized option '${p}'`),n.err(`Try 'tar --help' or 'tar --usage' for more information.
`),2;continue}if(p[0]==="-"&&p.length>1){for(let h=1;h<p.length;h++){let m=p[h];if("cxt".includes(m)){if(s&&s!==m)return n.error("You may not specify more than one '-Acdtrux', '--delete' or  '--test-label' option"),n.err(`Try 'tar --help' or 'tar --usage' for more information.
`),2;s=m}else if(m==="v")i=!0;else if("zjJ".includes(m))o=!0;else if(m==="p")a=!0;else if(m==="f"){r=h+1<p.length?p.slice(h+1):e[++g];break}else if(m==="C"){l.push({C:h+1<p.length?p.slice(h+1):e[++g]});break}else if(m==="T"){let w=h+1<p.length?p.slice(h+1):e[++g],v="";if(w==="-")v=n.stdin?n.stdin.readAll():"";else try{v=t.get(n.sh.cwd,w).data}catch{return n.error(`${w}: Cannot open: No such file or directory`),2}for(let $ of v.split(`
`))$.trim()&&l.push($.trim());break}else return n.error(`invalid option -- '${m}'`),n.err(`Try 'tar --help' or 'tar --usage' for more information.
`),2}continue}l.push(p)}if(!s)return n.error("You must specify one of the '-Acdtrux', '--delete' or '--test-label' options"),n.err(`Try 'tar --help' or 'tar --usage' for more information.
`),2;if(!r)return n.error("Refusing to read archive contents from terminal (missing -f option?)"),n.err(`tar: Error is not recoverable: exiting now
`),2;let u=n.sh.cwd,d=(g,p)=>{let h=n.sh.cwd;try{n.sh.cwd=t.abs(h,g),p()}finally{n.sh.cwd=h}};try{if(s==="c"){let S=[],T=0,b=u;if(!l.filter(M=>typeof M=="string").length)return n.error("Cowardly refusing to create an empty archive"),n.err(`Try 'tar --help' or 'tar --usage' for more information.
`),2;let y=!1;for(let M of l){if(typeof M!="string"){b=t.abs(b,M.C);continue}M.startsWith("/")&&!y&&(n.err("tar: Removing leading `/' from member names\n"),y=!0);let R=n.sh.cwd;n.sh.cwd=b;try{Ht(n,M,S)}catch(E){if(!(E instanceof j))throw E;n.err(`tar: ${M}: Cannot stat: ${P[E.code]}
`),T=2}finally{n.sh.cwd=R}}let x=S.filter(M=>!f.some(R=>R.test(M.name.replace(/\/$/,"").split("/").pop())));return i&&n.out(x.map(M=>M.name+`
`).join("")),Zt(t,u,r,o?"tar.gz":"tar",x),T&&n.err(`tar: Exiting with failure status due to previous errors
`),T}let g;try{g=$t(t,u,r)}catch(S){if(!(S instanceof j))throw S;return n.err(`tar: ${r}: Cannot open: ${P[S.code]}
tar: Error is not recoverable: exiting now
`),2}if(!g||!g.kind.startsWith("tar"))return n.err(`tar: This does not look like a tar archive
tar: Exiting with failure status due to previous errors
`),2;if(o&&g.kind!=="tar.gz")return n.err(`
gzip: stdin: not in gzip format
tar: Child returned status 1
tar: Error is not recoverable: exiting now
`),2;let p=l.filter(S=>typeof S=="string"),h=l.filter(S=>typeof S!="string"),m=h.length?h.reduce((S,T)=>t.abs(S,T.C),u):u;if(h.length&&!t.tryGet("/",m))return n.err(`tar: ${h[h.length-1].C}: Cannot open: No such file or directory
tar: Error is not recoverable: exiting now
`),2;let w=g.entries.filter(S=>kt(p,S.name)),v=new Set;for(let S of w){for(let T of p)kt([T],S.name)&&v.add(T);if(s==="t")if(i){let T="student/student",b=S.t==="f"?re(S.data):0;n.out(`${me({t:S.t,mode:S.mode})} ${T} ${String(b).padStart(Math.max(1,19-T.length-1))} ${Xt(t,S.mt)} ${S.name}${S.t==="l"?" -> "+S.data:""}
`)}else n.out(S.name+`
`);else i&&n.out(S.name+`
`),d(m,()=>Yt(n,S,"",a))}let $=0;for(let S of p)v.has(S)||(n.err(`tar: ${S}: Not found in archive
`),$=2);return $&&n.err(`tar: Exiting with failure status due to previous errors
`),$}catch(g){if(!(g instanceof j))throw g;return n.err(`tar: ${r}: ${P[g.code]}
`),2}};A.zip=n=>{let t=q(n,{flags:"rqvjmyD9"});if(!t)return 16;if(t.rest.length<1)return n.err(`zip error: Nothing to do! (try: zip -r archive.zip folder)
`),12;let[e,...s]=t.rest;/\.[^/]*$/.test(e.split("/").pop())||(e+=".zip");let r=n.fs,i=n.sh.cwd;if(!s.length)return n.err(`
zip error: Nothing to do! (${e})
`),12;let o=[];if(r.tryGet(i,e)){let u=$t(r,i,e);if(!u||u.kind!=="zip")return n.err(`
zip error: Zip file structure invalid (${e})
`),3;o=u.entries}let a=[],c=0;for(let u of s){let d=r.tryGet(i,u);if(!d){n.err(`	zip warning: name not matched: ${u}
`),c=12;continue}if(d.t==="d"&&!t.f.r){a.push({t:"d",name:u.replace(/\/+$/,"")+"/",mode:d.mode,mt:d.mt});continue}Ht(n,u,a)}if(!a.length)return n.err(`
zip error: Nothing to do! (${e})
`),12;let l=new Map(o.map(u=>[u.name,u])),f="";for(let u of a)f+=`  ${l.has(u.name)?"updating":"adding"}: ${u.name} (stored 0%)
`,l.set(u.name,u);return t.f.q||n.out(f),Zt(r,i,e,"zip",[...l.values()]),c};A.unzip=n=>{let t=q(n,{flags:"lqonvZ1",vals:"d"});if(!t)return 10;let e=n.fs,s=n.sh.cwd,[r,...i]=t.rest;if(!r)return n.out(`UnZip 6.00 of 20 April 2009. Usage: unzip [-Z] [-opts[modifiers]] file[.zip] [list] [-d exdir]
`),0;!e.tryGet(s,r)&&e.tryGet(s,r+".zip")&&(r+=".zip");let o;try{o=$t(e,s,r)}catch(f){if(!(f instanceof j))throw f;return n.err(`unzip:  cannot find or open ${r}, ${r}.zip or ${r}.ZIP.
`),9}if(!o||o.kind!=="zip")return n.err(`  End-of-central-directory signature not found.  Either this file is not
  a zipfile, or it constitutes one disk of a multi-part archive.
unzip:  cannot find zipfile directory in ${r}.
`),9;let a=o.entries.filter(f=>kt(i,f.name));if(t.f.Z||t.f[1])return n.out(a.map(f=>f.name+`
`).join("")),0;if(t.f.l||t.f.v){let f=`Archive:  ${r}
  Length      Date    Time    Name
---------  ---------- -----   ----
`,u=0;for(let d of a){let g=d.t==="f"?re(d.data):0;u+=g,f+=`${String(g).padStart(9)}  ${Xt(e,d.mt)}   ${d.name}
`}return f+=`---------                     -------
${String(u).padStart(9)}                     ${a.length} file${a.length===1?"":"s"}
`,n.out(f),0}let c=t.f.d||"";if(c&&!e.tryGet(s,c)){let f=e.norm(s,c),u="";for(let d of f)u+="/"+d,e.tryGet("/",u)||e.mkdir("/",u)}let l=t.f.q?"":`Archive:  ${r}
`;for(let f of a){let u=(c?c.replace(/\/+$/,"")+"/":"")+f.name;f.t==="f"&&e.tryGet(s,u)&&t.f.n||(t.f.q||(l+=f.t==="d"?`   creating: ${u}
`:` extracting: ${u.padEnd(24)}
`),Yt(n,f,c,!0))}return n.out(l),0};A.zipinfo=n=>A.unzip({...n,args:["-Z1",...n.args.filter(t=>t!=="-1")]});A.gzip=A.gunzip=n=>{let t=q(n,{flags:"dkvfcrl9"});if(!t)return 1;let e=n.fs,s=n.sh.cwd,r=n.name==="gunzip"||t.f.d,i=0;for(let o of t.rest)try{let a=e.get(s,o);if(a.t==="d"){n.err(`${n.name}: ${o} is a directory -- ignored
`),i=2;continue}if(r){if(!/\.(gz|tgz)$/.test(o)){n.err(`${n.name}: ${o}: unknown suffix -- ignored
`),i=2;continue}if(!a.data.startsWith(`SAARTHI-GZIP
`)){n.err(`${n.name}: ${o}: not in gzip format
`),i=1;continue}let c=o.replace(/\.gz$/,"").replace(/\.tgz$/,".tar"),l=e.openWrite(s,c,!1);l.data=a.data.slice(13),l.mode=a.mode,a.am&&(l.am=a.am),t.f.k||e.unlink(s,o)}else{if(/\.gz$/.test(o)){n.err(`gzip: ${o} already has .gz suffix -- unchanged
`),i=2;continue}let c=e.openWrite(s,o+".gz",!1);c.data=`SAARTHI-GZIP
`+a.data,c.mode=a.mode,a.am&&(c.am=a.am),t.f.k||e.unlink(s,o)}}catch(a){if(!(a instanceof j))throw a;n.err(`${n.name}: ${o}: ${P[a.code]}
`),i=1}return i};A.zcat=n=>Y(n,n.args,t=>n.out(t.startsWith(`SAARTHI-GZIP
`)?t.slice(13):t));A.rsync=n=>{let t=q(n,{flags:"avrzhPnqpgtolDuiRc",long:{archive:"a",verbose:"v",recursive:"r",delete:"X","dry-run":"n",progress:"P",quiet:"q",update:"u",perms:"p",times:"t"}});if(!t)return 1;let{f:e}=t,s=n.fs,r=n.sh.cwd;if(t.rest.length<2)return n.err(`rsync: missing destination (usage: rsync [OPTION]... SRC [SRC]... DEST)
`),1;let i=t.rest.slice(0,-1),o=t.rest[t.rest.length-1],a=e.a||e.r,c=e.a||e.p,l=[],f=0,u=h=>{let m=s.tryGet(r,h);return m&&m.t==="d"?m:(m&&s.unlink(r,h),s.mkdir(r,h))},d=(h,m,w)=>{if(n.step(),h.t==="d"){let T=u(m);c&&(T.mode=h.mode),e.a&&(T.mt=h.mt),l.push(w+"/");for(let b of[...h.c.keys()].sort())d(h.c.get(b),m+"/"+b,w==="."?b:w+"/"+b);if(e.X)for(let b of[...T.c.keys()])h.c.has(b)||(s.unlink(r,m+"/"+b),l.push("deleting "+(w==="."?"":w+"/")+b));return}let v=s.tryLget(r,m);if(h.t==="l"){v&&s.unlink(r,m),s.symlink(h.target,r,m),l.push(w);return}if(v&&v.t==="d"&&s.unlink(r,m),v&&v.t==="f"&&v.data===h.data&&(!c||v.mode===h.mode))return;let S=s.openWrite(r,m,!1);S.data=h.data,S.mode=c?h.mode:v&&v.t==="f"?v.mode:h.mode&~s.umask,e.a&&(S.mt=h.mt),l.push(w)},g=s.tryGet(r,o),p=i.length>1||o.endsWith("/")||g&&g.t==="d"||i.some(h=>{let m=s.tryGet(r,h);return m&&m.t==="d"&&a});e.n;for(let h of i){let m;try{m=s.get(r,h)}catch(w){if(!(w instanceof j))throw w;n.err(`rsync: [sender] link_stat "${s.abs(r,h)}" failed: No such file or directory (2)
`),f=23;continue}if(m.t==="d"&&!a){n.out(`skipping directory ${h.replace(/\/+$/,"")||h}
`);continue}if(!e.n)try{if(p&&u(o.replace(/\/+$/,"")||o),m.t==="d"&&h.endsWith("/"))d(m,o.replace(/\/+$/,"")||".",".");else{let w=h.replace(/\/+$/,"").split("/").pop();d(m,p?o.replace(/\/+$/,"")+"/"+w:o,w)}}catch(w){if(!(w instanceof j))throw w;n.err(`rsync: ${P[w.code]}
`),f=23}}return e.v&&!e.q&&n.out(`sending incremental file list
`+l.map(h=>h+`
`).join("")+`
sent `+l.length+` files
`),f===23&&n.err(`rsync error: some files/attrs were not transferred (see previous errors) (code 23)
`),f};A.od=A.hexdump=A.xxd=n=>{let t=n.args.filter(r=>r[0]!=="-").length?(()=>{try{return n.fs.readFile(n.sh.cwd,n.args.filter(r=>r[0]!=="-")[0])}catch{return""}})():n.stdin?n.stdin.readAll():"",e=[...new TextEncoder().encode(t)],s="";if(n.args.includes("-c")){for(let r=0;r<e.length;r+=16)s+=r.toString(8).padStart(7,"0")+e.slice(r,r+16).map(i=>" "+(i===10?" \\n":i===9?" \\t":i===32?"   ":i>=32&&i<127?"   "+String.fromCharCode(i):i.toString(8).padStart(3,"0")).slice(-3).padStart(3)).join("")+`
`;s+=e.length.toString(8).padStart(7,"0")+`
`}else for(let r=0;r<e.length;r+=16)s+=r.toString(16).padStart(8,"0")+": "+e.slice(r,r+16).map(i=>i.toString(16).padStart(2,"0")).join(" ")+`
`;return n.out(s),0};A.awk=n=>Lt(n);A.gawk=A.mawk=A.nawk=A.awk;A.sed=n=>Wt(n);A.split=n=>{let t=q(n,{flags:"d",vals:"la"});if(!t)return 1;let e=parseInt(t.f.l||"1000",10),[s,r="x"]=t.rest,i="";if(Y(n,s?[s]:[],c=>{i=c}))return 1;let a=X(i);for(let c=0,l=0;c<a.length;c+=e,l++){let f=t.f.d?String(l).padStart(2,"0"):String.fromCharCode(97+Math.floor(l/26))+String.fromCharCode(97+l%26);try{n.fs.writeFile(n.sh.cwd,r+f,a.slice(c,c+e).map(u=>u+`
`).join(""),!1)}catch(u){return n.fsErr(r+f,u),1}}return 0};A.truncate=n=>{let t=q(n,{flags:"",vals:"s"});if(!t)return 1;for(let e of t.rest)try{let s=n.fs.openWrite(n.sh.cwd,e,!0),r=parseInt(t.f.s||"0",10);s.data=s.data.slice(0,r).padEnd(r,"\0")}catch(s){return n.fsErr(e,s),1}return 0};A.install=n=>(n.error("not available in the practice lab"),1);A.tree=n=>{let t=q(n,{flags:"daf",vals:"L"});if(!t)return 1;let e=t.rest[0]||".",s;try{s=n.fs.get(n.sh.cwd,e)}catch{return n.out(`${e}  [error opening dir]

0 directories, 0 files
`),2}let r=0,i=0,o=e+`
`,a=t.f.L?parseInt(t.f.L,10):1/0,c=(l,f,u)=>{let d=[...l.c.keys()].filter(g=>t.f.a||g[0]!==".").filter(g=>!t.f.d||l.c.get(g).t==="d").sort(xe);d.forEach((g,p)=>{let h=l.c.get(g),m=p===d.length-1;o+=f+(m?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+g+(h.t==="l"?" -> "+h.target:"")+`
`,h.t==="d"?(r++,u<a&&c(h,f+(m?"    ":"\u2502   "),u+1)):i++})};return s.t==="d"&&c(s,"",1),o+=`
${r} director${r===1?"y":"ies"}${t.f.d?"":`, ${i} file${i===1?"":"s"}`}
`,n.out(o),0};function Wn(n,t){let e=t?20:0,s=10,r=10,i={},o="",a="",c=[],l=0,f=n.replace(/\/\*[\s\S]*?\*\//g," ").replace(/#.*$/gm,"");for(;l<f.length;){let E=f[l];if(E===`
`||E===";"){c.push({t:"end"}),l++;continue}if(/\s/.test(E)){l++;continue}let O;if(O=/^([0-9A-F]+\.?[0-9A-F]*|\.[0-9A-F]+)/.exec(f.slice(l))){c.push({t:"num",v:O[0]}),l+=O[0].length;continue}if(O=/^[a-z_][a-z0-9_]*/.exec(f.slice(l))){c.push({t:"id",v:O[0]}),l+=O[0].length;continue}if(O=/^(\+\+|--|<=|>=|==|!=|&&|\|\||\+=|-=|\*=|\/=|%=|\^=|[-+*\/%^()=<>!,{}])/.exec(f.slice(l))){c.push({t:"op",v:O[0]}),l+=O[0].length;continue}if(E==='"'){let I=f.indexOf('"',l+1);c.push({t:"str",v:f.slice(l+1,I<0?f.length:I)}),l=I<0?f.length:I+1;continue}a+=`(standard_in) 1: illegal character: ${E}
`,l++}let u=(E,O)=>({v:E,sc:O}),d=E=>(E.split(".")[1]||"").length,g=0,p=()=>c[g],h=()=>m(),m=()=>{let E=p(),O=c[g+1];if(E&&E.t==="id"&&O&&O.t==="op"&&/^[-+*\/%^]?=$/.test(O.v)&&O.v!=="=="){g+=2;let I=m(),W=E.v==="scale"?u(e,0):E.v==="obase"?u(s,0):E.v==="ibase"?u(r,0):i[E.v]||u(0,0);return O.v!=="="&&(I=M(O.v[0],W,I)),E.v==="scale"?e=Math.trunc(I.v):E.v==="obase"?s=Math.max(2,Math.trunc(I.v)):E.v==="ibase"?r=Math.min(16,Math.max(2,Math.trunc(I.v))):i[E.v]=I,{assigned:!0,val:I}}return w()},w=()=>{let E=v();for(;p()&&p().v==="||";){g++;let O=v();E=u(y(E).v||y(O).v?1:0,0)}return E},v=()=>{let E=$();for(;p()&&p().v==="&&";){g++;let O=$();E=u(y(E).v&&y(O).v?1:0,0)}return E},$=()=>{let E=S();for(;p()&&["<",">","<=",">=","==","!="].includes(p().v);){let O=c[g++].v,I=S(),W=y(E).v,V=y(I).v;E=u({"<":W<V,">":W>V,"<=":W<=V,">=":W>=V,"==":W===V,"!=":W!==V}[O]?1:0,0)}return E},S=()=>{let E=T();for(;p()&&(p().v==="+"||p().v==="-");){let O=c[g++].v;E=M(O,y(E),y(T()))}return E},T=()=>{let E=b();for(;p()&&["*","/","%"].includes(p().v);){let O=c[g++].v;E=M(O,y(E),y(b()))}return E},b=()=>{let E=N();return p()&&p().v==="^"?(g++,M("^",y(E),y(b()))):E},N=()=>{if(p()&&p().v==="-"){g++;let E=y(N());return u(-E.v,E.sc)}return p()&&p().v==="!"?(g++,u(y(N()).v?0:1,0)):x()},y=E=>E.assigned?E.val:E,x=()=>{let E=c[g++];if(!E)throw new Error("syntax error");if(E.t==="num")return r!==10&&!E.v.includes(".")?u(parseInt(E.v,r),0):u(parseFloat(E.v),d(E.v));if(E.t==="id"){if(p()&&p().v==="("){g++;let O=y(h());if(!p()||p().v!==")")throw new Error("syntax error");g++;let I={sqrt:W=>Math.sqrt(W),s:Math.sin,c:Math.cos,a:Math.atan,l:Math.log,e:Math.exp,length:W=>String(W).replace(/[-.]/g,"").length,scale:()=>0};if(!I[E.v])throw new Error(`Function ${E.v} not defined.`);if(E.v==="sqrt"&&O.v<0)throw new Error("Square root of a negative number");return u(I[E.v](O.v),E.v==="sqrt"?Math.max(e,O.sc):e)}return E.v==="scale"?u(e,0):E.v==="obase"?u(s,0):E.v==="ibase"?u(r,0):i[E.v]||u(0,0)}if(E.v==="("){let O=y(h());if(!p()||p().v!==")")throw new Error("syntax error");return g++,O}throw new Error("syntax error")},M=(E,O,I)=>{switch(E){case"+":return u(O.v+I.v,Math.max(O.sc,I.sc));case"-":return u(O.v-I.v,Math.max(O.sc,I.sc));case"*":return u(O.v*I.v,Math.min(O.sc+I.sc,Math.max(e,O.sc,I.sc)));case"/":if(I.v===0)throw new Error("Divide by zero");return u(O.v/I.v,e);case"%":{if(I.v===0)throw new Error("Divide by zero");if(e===0&&O.sc===0&&I.sc===0)return u(O.v%I.v,0);let W=Math.trunc(O.v/I.v*Math.pow(10,e))/Math.pow(10,e);return u(O.v-W*I.v,Math.max(e+I.sc,O.sc))}case"^":{let W=Math.trunc(I.v);return u(Math.pow(O.v,W),W<0?e:Math.min(O.sc*W,Math.max(e,O.sc)))}}return O},R=E=>{if(s!==10){let Z=Math.trunc(E.v);return(Z<0?"-":"")+Math.abs(Z).toString(Math.min(s,36)).toUpperCase()}let O=E.v,I=E.sc,W=Math.pow(10,I);O=Math.trunc(Math.round(O*W*1e6)/1e6)/W;let V=I?Math.abs(O).toFixed(I):String(Math.trunc(Math.abs(O)));return V.startsWith("0.")&&(V=V.slice(1)),O<0&&/[1-9]/.test(V)&&(V="-"+V),V};for(;g<c.length;){if(p().t==="end"){g++;continue}if(p().t==="str"){o+=c[g++].v.replace(/\\n/g,`
`);continue}if(p().t==="id"&&(p().v==="quit"||p().v==="halt"))break;if(p().t==="id"&&p().v==="print"){for(g++;;){let E=p();if(!E||E.t==="end")break;if(E.t==="str"?(o+=E.v.replace(/\\n/g,`
`).replace(/\\t/g,"	"),g++):o+=R(y(h())),p()&&p().v===",")g++;else break}continue}try{let E=h();if(E.assigned||(o+=R(E)+`
`),p()&&p().t!=="end")throw new Error("syntax error")}catch(E){for(a+=E.message==="Divide by zero"?`Runtime error (func=(main), adr=5): Divide by zero
`:`(standard_in) 1: ${E.message}
`;g<c.length&&c[g].t!=="end";)g++}}return{out:o,err:a}}var oe=class{constructor(t){this.code=t}},Ee=class{constructor(t){this.n=t}},Me=class{constructor(t){this.n=t}},Te=class{constructor(t){this.code=t}},ie=class extends Error{constructor(t){super(t),this.limit=!0}},Pe=class{},G=class extends Error{constructor(t,e=1,s=!1){super(t),this.status=e,this.fatal=s}},ce=class{constructor(t="",e=!1){this.data=String(t),this.pos=0,this.isFile=e}get eof(){return this.pos>=this.data.length}readLine(){if(this.pos>=this.data.length)return null;let t=this.data.indexOf(`
`,this.pos);if(t<0){let s=this.data.slice(this.pos);return this.pos=this.data.length,[s,!1]}let e=this.data.slice(this.pos,t);return this.pos=t+1,[e,!0]}readUntil(t){if(this.pos>=this.data.length)return null;let e=this.data.indexOf(t,this.pos);if(e<0){let r=this.data.slice(this.pos);return this.pos=this.data.length,[r,!1]}let s=this.data.slice(this.pos,e);return this.pos=e+1,[s,!0]}readChars(t){let e=this.data.slice(this.pos,this.pos+t);return this.pos+=e.length,e}readAll(){let t=this.data.slice(this.pos);return this.pos=this.data.length,t}},Ie=class{constructor(t,e){this.parts=[],this.len=0,this.limits=t,this.cap=e}write(t){if(t){if(this.len+=t.length,this.cap&&this.len>this.cap){let e=t.length-(this.len-this.cap);throw e>0&&this.parts.push(t.slice(0,e)),this.len=this.cap,this.pipe?new Pe:new ie("output")}this.parts.push(t)}}text(){return this.parts.join("")}},nt=class{write(){}},St=class{constructor(t,e){this.sh=t,this.node=e}write(t){if(t){try{this.sh.fs.append(this.node,t)}catch{throw new G("write error: File too large")}this.node.mt=this.sh.fs.clock}}},Pn=/^[A-Za-z_][A-Za-z0-9_]*$/,Vn=new Set(["break","continue","return","exit","export","readonly","set","shift","unset","eval",".","source",":","exec","trap"]);function Ze(n){return n===""?"''":/^[\w@%+=:,./-]+$/.test(n)?n:"'"+n.replace(/'/g,"'\\''")+"'"}var tt=new Map;function Re(n){let t=tt.get(n);return t||(t=De(n),tt.size>500&&tt.clear(),tt.set(n,t)),t}var Ve=class n{constructor(t,e,s={}){this.fs=t,this.cwd=e,this.scopes=[new Map],this.funcs=new Map,this.pos=[s.name||"script.sh",...s.args||[]],this.status=0,this.opts={e:!1,u:!1,x:!1,pipefail:!1,noglob:!1},this.limits=s.limits||{steps:0,maxSteps:2e5,deadline:Date.now()+2e3},this.lineno=1,this.funcDepth=0,this.loopDepth=0,this.condDepth=0,this.rand={s:20260929},this.subStatus=null,this.scriptName=s.name||"script.sh",this.fds=null;let r={HOME:_,USER:U,LOGNAME:U,SHELL:"/bin/bash",PATH:"/usr/local/bin:/usr/bin:/bin",LANG:"en_US.UTF-8",PWD:e,OLDPWD:e,HOSTNAME:"saarthi",TERM:"xterm-256color"};for(let[i,o]of Object.entries(r))this.scopes[0].set(i,{v:o,x:!0});for(let[i,o]of Object.entries({IFS:` 	
`,BASH:"/bin/bash",BASH_VERSION:"5.2.21(1)-release",UID:"1000",EUID:"1000",PPID:"4200",SHLVL:"1",PS1:"\\u@\\h:\\w\\$ ",PS4:"+ ",OSTYPE:"linux-gnu",HOSTTYPE:"x86_64"}))this.scopes[0].set(i,{v:o})}clone(){let t=Object.create(n.prototype);return Object.assign(t,this),t.scopes=this.scopes.map(e=>{let s=new Map;for(let[r,i]of e)s.set(r,{...i,arr:i.arr?new Map(i.arr):void 0,assoc:i.assoc?new Map(i.assoc):void 0});return s}),t.funcs=new Map(this.funcs),t.pos=[...this.pos],t.opts={...this.opts},t.rand={...this.rand},t.isSub=!0,t}step(){let t=this.limits;if(++t.steps>t.maxSteps)throw new ie("steps");if(!(t.steps&255)&&Date.now()>t.deadline)throw new ie("time")}errp(){return`${this.scriptName}: line ${this.lineno}: `}warn(t){this.fds[2].write(this.errp()+t+`
`)}findVar(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].get(t);if(s)return s}return null}getVar(t){if(t==="RANDOM")return this.rand.s=(this.rand.s*1103515245+12345)%2147483648,String(this.rand.s>>16&32767);if(t==="LINENO")return String(this.lineno);if(t==="SECONDS")return"0";if(t==="BASHPID"||t==="$")return"4242";let e=this.findVar(t);if(!(!e||e.unset))return e.arr?e.arr.has(0)?e.arr.get(0):void 0:e.assoc?e.assoc.has("0")?e.assoc.get("0"):void 0:e.v}checkReadonly(t,e){if(t&&t.r)throw new G(`${e}: readonly variable`,1,!0)}setVar(t,e,{local:s=!1}={}){if(e=String(e),e.length>1e6)throw new ie("memory");let r=s?this.scopes[this.scopes.length-1].get(t):this.findVar(t);if(this.checkReadonly(r,t),r||(r={},(s?this.scopes[this.scopes.length-1]:this.scopes[0]).set(t,r)),r.i&&(e=String(this.arith(e))),delete r.unset,r.arr){r.arr.set(0,e);return}if(r.assoc){r.assoc.set("0",e);return}r.v=e}setElem(t,e,s){let r=this.findVar(t);if(this.checkReadonly(r,t),r||(r={arr:new Map},this.scopes[0].set(t,r)),r.unset&&(r.arr||r.assoc)&&delete r.unset,r.assoc){r.assoc.set(String(e),String(s));return}r.arr||(r.arr=new Map,r.v!==void 0&&!r.unset&&r.arr.set(0,r.v),delete r.v,delete r.unset);let i=typeof e=="number"?e:this.arith(e);if(i<0){let o=r.arr.size?Math.max(...r.arr.keys())+1:0;if(i+=o,i<0)throw new G(`${t}[${e}]: bad array subscript`)}r.i&&(s=String(this.arith(s))),r.arr.set(i,String(s))}arrayValues(t){return!t||t.unset?[]:t.arr?[...t.arr.entries()].sort((e,s)=>e[0]-s[0]).map(e=>e[1]):t.assoc?[...t.assoc.values()]:t.v===void 0?[]:[t.v]}arrayKeys(t){return!t||t.unset?[]:t.arr?[...t.arr.keys()].sort((e,s)=>e-s).map(String):t.assoc?[...t.assoc.keys()]:t.v===void 0?[]:["0"]}arith(t){let e=this;try{return at(t,{nounset:this.opts.u,get(s,r){if(r==null)return e.getVar(s);let i=e.findVar(s);if(i){if(i.assoc)return i.assoc.get(String(r));if(i.arr){let o=r;return o<0&&(o+=i.arr.size?Math.max(...i.arr.keys())+1:0),i.arr.get(o)}return r===0?i.v:void 0}},set(s,r,i){r==null?e.setVar(s,i):e.setElem(s,r,i)}})}catch(s){throw s instanceof J?new G(`${String(t).replace(/^\s+/,"")}: ${s.message}`):s}}braceExpand(t){if(!t.includes("{"))return[t];let e=0,s=t.length;for(;e<s;){let r=t[e];if(r==="\\"){e+=2;continue}if(r==="'"){let i=t.indexOf("'",e+1);e=i<0?s:i+1;continue}if(r==='"'){for(e++;e<s&&t[e]!=='"';)t[e]==="\\"&&e++,e++;e++;continue}if(r==="$"&&t[e+1]==="{"){let i=0;for(;e<s;e++)if(t[e]==="{")i++;else if(t[e]==="}"&&!--i)break;e++;continue}if(r==="{"){let i=0,o=e,a=[];for(;o<s;o++){let d=t[o];if(d==="\\"){o++;continue}if(d==="'"){let g=t.indexOf("'",o+1);if(g<0)break;o=g;continue}if(d==='"'){for(o++;o<s&&t[o]!=='"';)t[o]==="\\"&&o++,o++;continue}if(d==="$"&&t[o+1]==="{"){let g=0;for(;o<s;o++)if(t[o]==="{")g++;else if(t[o]==="}"&&!--g)break;continue}if(d==="{")i++;else if(d==="}"){if(!--i)break}else d===","&&i===1&&a.push(o)}if(o>=s)return[t];let c=t.slice(0,e),l=t.slice(e+1,o),f=t.slice(o+1),u=null;if(a.length){u=[];let d=e+1;for(let g of a)u.push(t.slice(d,g)),d=g+1;u.push(t.slice(d,o))}else{let d=/^(-?\d+|[A-Za-z])\.\.(-?\d+|[A-Za-z])(?:\.\.(-?\d+))?$/.exec(l);d&&(u=this.braceSeq(d))}if(u){let d=[];for(let g of u)for(let p of this.braceExpand(c+g+f))d.push(p);if(d.length>1e5)throw new ie("memory");return d}e++;continue}e++}return[t]}braceSeq(t){let[,e,s,r]=t,i=r&&Math.abs(parseInt(r,10))||1,o=[];if(/^-?\d+$/.test(e)&&/^-?\d+$/.test(s)){let a=parseInt(e,10),c=parseInt(s,10),l=/^-?0\d/.test(e)||/^-?0\d/.test(s)?Math.max(e.length,s.length):0,f=u=>{if(!l)return String(u);let d=u<0,g=String(Math.abs(u)).padStart(l-(d?1:0),"0");return(d?"-":"")+g};if(a<=c){for(let u=a;u<=c;u+=i)if(o.push(f(u)),o.length>1e5)throw new ie("memory")}else for(let u=a;u>=c;u-=i)if(o.push(f(u)),o.length>1e5)throw new ie("memory");return o}if(/^[A-Za-z]$/.test(e)&&/^[A-Za-z]$/.test(s)){let a=e.charCodeAt(0),c=s.charCodeAt(0);if(a<=c)for(let l=a;l<=c;l+=i)o.push(String.fromCharCode(l));else for(let l=a;l>=c;l-=i)o.push(String.fromCharCode(l));return o}return null}scan(t,e={}){let s=[],r="",i=()=>{r&&(s.push({s:r,q:!1,split:!1}),r="")},o=l=>{i(),s.push(l)},a=0,c=t.length;for(;a<c;){let l=t[a];if(l==="\\"){if(a+1>=c){r+="\\",a++;continue}if(t[a+1]===`
`){a+=2;continue}o({s:t[a+1],q:!0}),a+=2;continue}if(l==="'"){let f=t.indexOf("'",a+1);o({s:t.slice(a+1,f<0?c:f),q:!0}),a=f<0?c:f+1;continue}if(l==='"'){i(),a=this.scanDq(t,a+1,s,!1);continue}if(l==="$"){if(t[a+1]==="'"){let u=a+2,d="";for(;u<c&&t[u]!=="'";){if(t[u]==="\\"&&u+1<c){d+=t[u]+t[u+1],u+=2;continue}d+=t[u++]}o({s:se(d,{printf:!0})[0],q:!0}),a=u+1;continue}if(t[a+1]==='"'){i(),a=this.scanDq(t,a+2,s,!1);continue}let f=this.dollar(t,a,!1);if(f.lit!==void 0){r+=f.lit,a=f.end;continue}i(),this.emit(s,f.val,!1),a=f.end;continue}if(l==="`"){let[f,u]=this.backtick(t,a);i(),s.push({s:this.cmdSub(f),q:!1,split:!0}),a=u;continue}if(l==="~"&&(a===0||e.assign&&(t[a-1]==="="||t[a-1]===":"))){let f=/^~([A-Za-z0-9_.+-]*)/.exec(t.slice(a)),u=t[a+f[0].length];if(u===void 0||u==="/"||e.assign&&u===":"){let d=f[1],g=null;if(d===""?g=this.getVar("HOME")??_:d===U?g=_:d==="root"?g="/root":d==="+"?g=this.getVar("PWD"):d==="-"&&(g=this.getVar("OLDPWD")),g!=null){o({s:g,q:!0}),a+=f[0].length;continue}}}r+=l,a++}return i(),s}emit(t,e,s){if(e&&typeof e=="object"){if(s){if(e.join){t.push({s:e.list.join(e.join),q:!0});return}e.list.forEach((r,i)=>{i&&t.push({brk:!0}),t.push({s:r,q:!0})}),e.list.length||t.push({atEmpty:!0});return}e.list.forEach((r,i)=>{i&&t.push({brk:!0}),t.push({s:r,q:!1,split:!0})});return}t.push({s:e??"",q:s,split:!s})}scanDq(t,e,s,r){let i=t.length,o=[],a="",c=()=>{a&&(o.push({s:a,q:!0}),a="")};for(;e<i;){let f=t[e];if(!r&&f==='"'){e++;break}if(f==="\\"){let u=t[e+1];if(u==="$"||u==="`"||u==="\\"||!r&&u==='"'){a+=u,e+=2;continue}if(u===`
`){e+=2;continue}a+=f,e++;continue}if(f==="$"){let u=this.dollar(t,e,!0);if(u.lit!==void 0){a+=u.lit,e=u.end;continue}c(),this.emit(o,u.val,!0),e=u.end;continue}if(f==="`"){let[u,d]=this.backtick(t,e);a+=this.cmdSub(u),e=d;continue}a+=f,e++}c(),o.length>0&&o.every(f=>f.atEmpty)||s.push({s:"",q:!0});for(let f of o)f.atEmpty||s.push(f);return e}backtick(t,e){let s=e+1,r="";for(;s<t.length&&t[s]!=="`";){if(t[s]==="\\"&&"$`\\".includes(t[s+1])){r+=t[s+1],s+=2;continue}r+=t[s++]}return[r,s+1]}dollar(t,e,s){let r=t[e+1];if(t.startsWith("$((",e)){let i=new de(t);i.i=e+3;try{i.skipBalanced("((","))",e)}catch{let c=new de(t);return c.i=e+2,c.skipCmdSub(e),{end:c.i,val:this.cmdSub(t.slice(e+2,c.i-1))}}let o=t.slice(e+3,i.i-2);return{end:i.i,val:String(this.arith(this.expandText(o)))}}if(r==="("){let i=new de(t);return i.i=e+2,i.skipCmdSub(e),{end:i.i,val:this.cmdSub(t.slice(e+2,i.i-1))}}if(r==="{"){let i=new de(t);return i.i=e,i.skipDollar(e),{end:i.i,val:this.paramExpand(t.slice(e+2,i.i-1),s)}}if(r!==void 0&&/[A-Za-z_]/.test(r)){let i=/^[A-Za-z_]\w*/.exec(t.slice(e+1));return{end:e+1+i[0].length,val:this.getParam(i[0],null,s)}}return r!==void 0&&/[0-9@*#?$!\-]/.test(r)?{end:e+2,val:this.getParam(r,null,s)}:{end:e+1,lit:"$"}}expandText(t){let e=[];return this.scanDq(t.replace(/["']/g,""),0,e,!0),e.map(s=>s.s||"").join("")}getParam(t,e,s){let r=!1,i,o=this.pos;if(/^\d+$/.test(t)){let a=parseInt(t,10);i=a<o.length?o[a]:void 0,e===null&&i===void 0&&(r=!0)}else if(t==="@"||t==="*")i={list:o.slice(1),join:t==="*"?(this.getVar("IFS")??" ").charAt(0):null};else if(t==="#")i=String(o.length-1);else if(t==="?")i=String(this.status);else if(t==="$")i="4242";else if(t==="!")i="";else if(t==="-")i="hB"+(this.opts.e?"e":"")+(this.opts.u?"u":"")+(this.opts.x?"x":"");else if(e!=null){let a=this.findVar(t);if(e==="@"||e==="*")i={list:this.arrayValues(a),join:e==="*"?(this.getVar("IFS")??" ").charAt(0):null};else if(!a||a.unset)i=void 0,r=!0;else if(a.assoc)i=a.assoc.get(this.expandWordSingle(e)),r=i===void 0;else{let c=this.arith(this.expandText(e));a.arr?(c<0&&(c+=a.arr.size?Math.max(...a.arr.keys())+1:0),i=a.arr.get(c)):i=c===0?a.v:void 0,r=i===void 0}}else i=this.getVar(t),r=i===void 0;if(r&&this.opts.u&&!/^[@*]$/.test(t))throw new G(`${t}${e!=null?"["+e+"]":""}: unbound variable`,127,!0);return i&&typeof i=="object"&&i.join!==null&&!s&&(i={list:i.list,join:null}),i}paramExpand(t,e){let s=()=>{throw new G(`\${${t}}: bad substitution`,1,!0)};if(t==="#")return String(this.pos.length-1);let r;if(t.length>1&&t[0]==="#"&&(r=/^#([A-Za-z_]\w*|\d+|[@*])(?:\[([^\]]*)\])?$/.exec(t))){let[,w,v]=r;if(w==="@"||w==="*")return String(this.pos.length-1);if(v==="@"||v==="*")return String(this.arrayValues(this.findVar(w)).length);let $=this.getParam(w,v===void 0?null:v,!0);return String([...String($??"")].length)}if(t[0]==="!"){if(r=/^!([A-Za-z_]\w*)\[([@*])\]$/.exec(t))return{list:this.arrayKeys(this.findVar(r[1])),join:r[2]==="*"&&e?" ":null};if(r=/^!([A-Za-z_]\w*)$/.exec(t)){let w=this.getVar(r[1])??"",v=/^([A-Za-z_]\w*)(?:\[(.*)\])?$/.exec(w);if(!v){if(w==="")return"";s()}return this.getParam(v[1],v[2]===void 0?null:v[2],e)}s()}r=/^([A-Za-z_]\w*|\d+|[@*#?$!0-])/.exec(t),r||s();let i=r[0],o=t.slice(i.length),a=null;if(o[0]==="["){let w=0,v=0;for(;v<o.length;v++)if(o[v]==="[")w++;else if(o[v]==="]"&&!--w)break;v>=o.length&&s(),a=o.slice(1,v),o=o.slice(v+1)}let c=i==="@"||i==="*"||a==="@"||a==="*",l=this.opts.u;this.opts.u=!1;let f;try{f=this.getParam(i,a,!0)}finally{this.opts.u=l}let u=f===void 0||c&&f.list.length===0,d=u||!c&&f===""||c&&f.list.join("")===""&&f.list.length<=1,g=w=>this.expandWordPart(w,e);if(o===""){if(u&&this.opts.u&&!c)throw new G(`${i}: unbound variable`,127,!0);return c&&f.join!==null&&!e?{list:f.list,join:null}:f}let p=/^(:[-=+?]|[-=+?]|##|#|%%|%|\/\/|\/#|\/%|\/|\^\^|\^|,,|,|:|@)/.exec(o);p||s(),p=p[0];let h=o.slice(p.length);switch(p){case":-":case"-":return(p===":-"?d:u)?g(h):f;case":=":case"=":{if(p===":="?d:u){if(!/^[A-Za-z_]/.test(i))throw new G(`$${i}: cannot assign in this way`,1,!0);let w=g(h);return a!==null?this.setElem(i,a,w):this.setVar(i,w),w}return f}case":+":case"+":return(p===":+"?d:u)?"":g(h);case":?":case"?":if(p===":?"?d:u)throw new G(`${i}: ${h?g(h):p===":?"?"parameter null or not set":"parameter not set"}`,1,!0);return f;case":":{let w=qn(h),v=this.arith(this.expandText(w[0])),$=w.length>1?this.arith(this.expandText(w[1])):null;if(c){let b=f.list;if((i==="@"||i==="*")&&(b=[this.pos[0],...b]),v<0&&(v=Math.max(0,b.length+v)),$!==null&&$<0)throw new G(`${w[1]}: substring expression < 0`,1,!0);return{list:b.slice(v,$===null?void 0:v+$),join:f.join}}let S=[...String(f??"")];if(v<0&&(v=S.length+v),v<0||v>S.length)return"";let T=S.length;if($!==null&&(T=$<0?S.length+$:v+$),T<v){if($<0)throw new G(`${w[1].trim()}: substring expression < 0`,1,!0);return""}return S.slice(v,T).join("")}case"@":{let w=v=>h==="Q"?Ze(v):h==="U"?v.toUpperCase():h==="L"?v.toLowerCase():h==="u"?v.charAt(0).toUpperCase()+v.slice(1):v;return c?{list:f.list.map(w),join:f.join}:w(String(f??""))}}let m=w=>c?{list:f.list.map(w),join:f.join}:w(String(f??""));if(p==="#"||p==="##"||p==="%"||p==="%%"){let w=new RegExp("^"+fe(this.expandPattern(h))+"$");return m(v=>{let $=v.length;if(p==="#"){for(let S=0;S<=$;S++)if(w.test(v.slice(0,S)))return v.slice(S);return v}if(p==="##"){for(let S=$;S>=0;S--)if(w.test(v.slice(0,S)))return v.slice(S);return v}if(p==="%"){for(let S=$;S>=0;S--)if(w.test(v.slice(S)))return v.slice(0,S);return v}for(let S=0;S<=$;S++)if(w.test(v.slice(S)))return v.slice(0,S);return v})}if(p[0]==="/"){let w=0,v="";for(;w<h.length;w++){if(h[w]==="\\"){v+=h[w]+(h[w+1]??""),w++;continue}if(h[w]==="/")break;v+=h[w]}let $=w<h.length,S=$?h.slice(w+1):"",T=this.expandPattern(v),b=new RegExp("^"+fe(T)+"$"),N=$?this.expandReplacement(S):[{s:""}],y=x=>N.map(M=>M.amp?x:M.s).join("");return m(x=>{if(T==="")return x;let M=x.length;if(p==="/#"){for(let I=M;I>=0;I--)if(b.test(x.slice(0,I)))return y(x.slice(0,I))+x.slice(I);return x}if(p==="/%"){for(let I=0;I<=M;I++)if(b.test(x.slice(I)))return x.slice(0,I)+y(x.slice(I));return x}let R="",E=0,O=!1;for(;E<=M;){let I=-1;if(!O){for(let W=M;W>E;W--)if(b.test(x.slice(E,W))){I=W;break}}if(I>0){R+=y(x.slice(E,I)),E=I,p==="/"&&(O=!0);continue}E<M&&(R+=x[E]),E++}return R})}if(p==="^^"||p==="^"||p===",,"||p===","){let w=p[0]==="^",v=p.length===2,$=h?new RegExp("^"+fe(this.expandPattern(h))+"$"):null;return m(S=>[...S].map((T,b)=>(v||b===0)&&(!$||$.test(T))?w?T.toUpperCase():T.toLowerCase():T).join(""))}s()}expandWordPart(t,e){if(e){let s=[];return this.scanDq(t+'"',0,s,!1),s.map(r=>r.s||"").join("")}return this.scan(t,{}).map(s=>s.s||"").join("")}expandReplacement(t){let e=this.scan(t,{}),s=[];for(let r of e){if(r.brk||r.atEmpty)continue;if(r.q){s.push({s:r.s});continue}let i=r.s,o;for(;(o=i.indexOf("&"))>=0;)o&&s.push({s:i.slice(0,o)}),s.push({amp:!0}),i=i.slice(o+1);i&&s.push({s:i})}return s}expandPattern(t){return this.scan(t,{}).map(e=>e.brk||e.atEmpty?"":e.q?e.s.replace(/[\\*?[\]]/g,"\\$&"):e.s).join("")}expandWordSingle(t,e={}){return this.scan(t,e).map(s=>s.brk?" ":s.s||"").join("")}expandHeredoc(t){let e=[];return this.scanDq(t,0,e,!0),e.map(s=>s.brk?" ":s.s||"").join("")}expandWords(t){let e=[];for(let s of t){for(let r of this.braceExpand(s)){let i=this.scan(r);for(let o of this.splitFields(i)){if(!this.opts.noglob&&o.glob&&ft(o.pat)){let a=this.glob(o.pat);if(a.length){e.push(...a);continue}}e.push(o.s)}}if(e.length>1e5)throw new ie("memory")}return e}splitFields(t){let e=this.getVar("IFS")??` 	
`,s=[],r=null,i=()=>{r||(r={s:"",pat:"",hasQ:!1,glob:!1})},o=a=>{r&&(a||r.s!==""||r.hasQ)&&s.push(r),r=null};for(let a of t){if(a.brk){o(!1);continue}if(!a.atEmpty){if(a.q){i(),r.s+=a.s,r.pat+=a.s.replace(/[\\*?[\]]/g,"\\$&"),r.hasQ=!0;continue}if(!a.split||e===""){i(),r.s+=a.s,r.pat+=a.s,r.glob=!0,a.split&&(r.hasQ=r.hasQ||!1);continue}for(let c of a.s)e.includes(c)?c===" "||c==="	"||c===`
`?o(!1):(i(),o(!0)):(i(),r.s+=c,r.pat+=c,r.glob=!0)}}return o(!1),s}glob(t){if(t.length>1&&t.endsWith("/")){let o=t.replace(/\/+$/,"");return this.glob(o).filter(a=>{let c=this.fs.tryGet(this.cwd,a);return c&&c.t==="d"}).map(a=>a+"/")}let e=t.startsWith("/"),s=t.split("/").filter((o,a)=>o!==""||a===0),r=[e?"":null],i=e?s.slice(1):s;for(let o=0;o<i.length;o++){let a=i[o],c=o===i.length-1,l=[];for(let f of r){let u=f===null?".":f===""?"/":f,d=this.fs.tryGet(this.cwd,u);if(!d||d.t!=="d"||!this.fs.can(d,4))continue;let g=m=>f===null?m:f===""?"/"+m:f+"/"+m;if(!ft(a)){let m=jt(a);if(m==="."||m===".."){l.push(g(m));continue}let w=d.c.get(m);w&&(c||w.t==="d")&&l.push(g(m));continue}let p=new RegExp("^"+fe(a)+"$"),h=[...d.c.keys()].filter(m=>(m[0]!=="."||a[0]===".")&&p.test(m)).sort(Ce);for(let m of h){let w=d.c.get(m);(c||w.t==="d")&&l.push(g(m))}}if(r=l,!r.length)return[]}return r.filter(o=>o!==null&&o!=="")}cmdSub(t){let e=this.clone(),s=new Ie(this.limits,1e6),r=[...this.fds];r[1]=s;let i=0;try{let o=Re(t);e.fds=r,i=e.execList(o,r)}catch(o){if(o instanceof oe)i=o.code;else if(o instanceof ne)this.fds[2].write(`${this.errp()}command substitution: ${o.message}
`),i=2;else if(o instanceof ie&&o.message==="output")i=1;else throw o}return this.subStatus=i,this.status=i,s.text().replace(/\n+$/,"")}run(t,e){this.fds=e;try{return this.execList(t,e)}catch(s){if(s instanceof oe)return s.code;if(s instanceof G)return e[2].write(this.errp()+s.message+`
`),s.status;if(s instanceof Te)return s.code;if(s instanceof Ee||s instanceof Me)return 0;throw s}}execList(t,e){let s=0;for(let r of t.items)if(s=this.exec(r.node,e),this.status=s,s!==0&&this.opts.e&&this.condDepth===0&&!r.node._noErrexit&&!(r.node.type==="andor"&&r.node._lastRan===!1))throw new oe(s);return s}exec(t,e){switch(this.step(),t.type){case"list":return this.execList(t,e);case"simple":return this.execSimple(t,e);case"andor":{this.condDepth++;let s,r=!1;try{s=this.exec(t.first,e);for(let i=0;i<t.rest.length;i++){let o=t.rest[i];this.status=s;let a=i===t.rest.length-1;if(o.op==="&&"&&s===0||o.op==="||"&&s!==0)if(a){this.condDepth--;try{s=this.exec(o.node,e),r=!0}finally{this.condDepth++}}else s=this.exec(o.node,e)}}finally{this.condDepth--}return t._lastRan=r,s}case"pipeline":return this.execPipeline(t,e);default:return this.withRedirs(t,e,s=>this.execCompound(t,s))}}execPipeline(t,e){t.bang&&this.condDepth++;let s=0;try{if(t.cmds.length===1)s=this.exec(t.cmds[0],e);else{let r=e[0],i=[];for(let o=0;o<t.cmds.length;o++){let a=o===t.cmds.length-1,c=a?e[1]:new Ie(this.limits,2e6);a||(c.pipe=!0);let l=[...e];l[0]=r,l[1]=c,!a&&t.stderrToo[o]&&(l[2]=c);let f=this.clone();f.fds=l;let u;try{u=f.exec(t.cmds[o],l)}catch(d){if(d instanceof oe)u=d.code;else if(d instanceof Pe)u=141;else if(d instanceof G)l[2].write(f.errp()+d.message+`
`),u=d.status;else if(d instanceof Te||d instanceof Ee||d instanceof Me)u=0;else throw d}i.push(u),a||(r=new ce(c.text()))}if(s=i[i.length-1],this.opts.pipefail){for(let o=i.length-1;o>=0;o--)if(i[o]){s=i[o];break}}this.pipestatus=i}}finally{t.bang&&this.condDepth--}return t.bang?s===0?1:0:s}withRedirs(t,e,s){if(!t.redirs||!t.redirs.length)return s(e);let r;try{r=this.applyRedirs(t.redirs,e)}catch(o){if(o instanceof G)return e[2].write(this.errp()+o.message+`
`),1;throw o}let i=this.fds;this.fds=r;try{return s(r)}finally{this.fds=i}}execCompound(t,e){switch(this.lineno=t.line||this.lineno,t.type){case"group":return this.execList(t.body,e);case"subshell":{let s=this.clone();s.fds=e;try{return s.execList(t.body,e)}catch(r){if(r instanceof oe)return r.code;if(r instanceof G)return e[2].write(s.errp()+r.message+`
`),r.status;throw r}}case"if":{for(let s of t.clauses){this.condDepth++;let r;try{r=this.execList(s.cond,e)}finally{this.condDepth--}if(r===0)return this.execList(s.body,e)}return t.else?this.execList(t.else,e):0}case"while":{let s=0;this.loopDepth++;try{for(;;){this.step(),this.condDepth++;let r;try{r=this.execList(t.cond,e)}finally{this.condDepth--}if(t.until?r===0:r!==0)break;try{s=this.execList(t.body,e)}catch(i){if(i instanceof Ee){if(i.n>1)throw i.n--,i;break}if(i instanceof Me){if(i.n>1)throw i.n--,i;continue}throw i}}}finally{this.loopDepth--}return s}case"for":{let s=t.words===null?this.pos.slice(1):this.expandWords(t.words),r=0;this.loopDepth++;try{for(let i of s){this.step(),this.setVar(t.var,i);try{r=this.execList(t.body,e)}catch(o){if(o instanceof Ee){if(o.n>1)throw o.n--,o;break}if(o instanceof Me){if(o.n>1)throw o.n--,o;continue}throw o}}}finally{this.loopDepth--}return r}case"cfor":{let s=0;this.loopDepth++;try{for(t.init.trim()&&this.arith(this.expandText(t.init));this.step(),!(t.cond.trim()&&this.arith(this.expandText(t.cond))===0);){try{s=this.execList(t.body,e)}catch(r){if(r instanceof Ee){if(r.n>1)throw r.n--,r;break}if(!(r instanceof Me))throw r;if(r.n>1)throw r.n--,r}t.step.trim()&&this.arith(this.expandText(t.step))}}finally{this.loopDepth--}return s}case"case":{let s=this.expandWordSingle(t.word),r=0,i=!1;for(;r<t.items.length;r++){let o=t.items[r];if(!(i||o.patterns.some(l=>new RegExp("^"+fe(this.expandPattern(l))+"$").test(s))))continue;let c=this.execList(o.body,e);if(o.term===";;")return c;if(o.term===";&"){i=!0;continue}if(i=!1,r===t.items.length-1)return c}return 0}case"arith":{let s=this.arith(this.expandText(t.expr));return this.opts.x&&e[2].write(`+ (( ${t.expr.trim()} ))
`),s!==0?0:1}case"cond":return this.evalCond(t.expr)?0:1;case"func":return this.funcs.set(t.name,t.body),0}return 0}evalCond(t){if(t.op==="&&")return this.evalCond(t.a)&&this.evalCond(t.b);if(t.op==="||")return this.evalCond(t.a)||this.evalCond(t.b);if(t.op==="!"&&!t.un&&!t.bin)return!this.evalCond(t.a);if(t.un)return tn(this,t.op,this.expandWordSingle(t.a));let e=this.expandWordSingle(t.a);switch(t.op){case"==":case"=":case"!=":{let s=this.expandPattern(t.b),r=new RegExp("^"+fe(s)+"$").test(e);return t.op==="!="?!r:r}case"=~":{let s=this.scan(t.b,{}).map(a=>a.brk?"":a.q?ve(a.s):a.s).join(""),r;try{r=$e(s,{ere:!0})}catch{return!1}let i=r.exec(e),o={arr:new Map};return i&&i.forEach((a,c)=>o.arr.set(c,a??"")),this.scopes[0].set("BASH_REMATCH",o),!!i}case"<":return e<this.expandWordSingle(t.b);case">":return e>this.expandWordSingle(t.b);case"-eq":case"-ne":case"-lt":case"-le":case"-gt":case"-ge":{let s=this.arith(e),r=this.arith(this.expandWordSingle(t.b));return{"-eq":s===r,"-ne":s!==r,"-lt":s<r,"-le":s<=r,"-gt":s>r,"-ge":s>=r}[t.op]}case"-nt":case"-ot":case"-ef":return en(this,t.op,e,this.expandWordSingle(t.b))}return!1}applyRedirs(t,e){let s=[...e];for(let r of t){let i;if(r.heredoc)i=null;else{let a=this.expandWords([r.target]);if(a.length!==1)throw new G(`${r.target}: ambiguous redirect`);i=a[0]}let o=r.op;if(o==="<<"||o==="<<-"){s[r.fd??0]=new ce(r.heredoc.quoted?r.heredoc.body:this.expandHeredoc(r.heredoc.body));continue}if(o==="<<<"){s[r.fd??0]=new ce(this.expandWordSingle(r.target)+`
`);continue}if(o===">&"||o==="<&"){if(/^\d+$/.test(i)){let a=s[+i];if(!a)throw new G(`${i}: Bad file descriptor`);s[r.fd??(o===">&"?1:0)]=a;continue}if(i==="-"){s[r.fd??(o===">&"?1:0)]=o===">&"?new nt:new ce("");continue}if(o===">&"&&r.fd===null){let a=this.openOut(i,!1,s);s[1]=a,s[2]=a;continue}throw new G(`${i}: ambiguous redirect`)}if(o==="&>"||o==="&>>"){let a=this.openOut(i,o==="&>>",s);s[1]=a,s[2]=a;continue}if(o===">"||o===">|"||o===">>"){s[r.fd??1]=this.openOut(i,o===">>",s);continue}if(o==="<"||o==="<>"){if(i==="/dev/null"){s[r.fd??0]=new ce("");continue}if(i==="/dev/stdin")continue;try{o==="<>"&&!this.fs.tryGet(this.cwd,i)&&this.fs.openWrite(this.cwd,i,!0),s[r.fd??0]=new ce(this.fs.readFile(this.cwd,i),!0)}catch(a){throw a instanceof j?new G(`${i}: ${P[a.code]}`):a}}}return s}openOut(t,e,s){if(t==="/dev/null")return new nt;if(t==="/dev/stdout"||t==="/dev/tty")return s[1];if(t==="/dev/stderr")return s[2];try{return new St(this,this.fs.openWrite(this.cwd,t,e))}catch(r){throw r instanceof j?new G(`${t}: ${P[r.code]}`):r}}assign(t,e=!1){if(t.array){let r=e?this.scopes[this.scopes.length-1].get(t.name):this.findVar(t.name);this.checkReadonly(r,t.name);let i=r&&r.assoc,o=t.append&&r?r:{...r||{},arr:i?void 0:new Map,assoc:i?new Map:void 0};!o.arr&&!o.assoc&&(o.arr=new Map,o.v!==void 0&&o.arr.set(0,o.v)),delete o.v,delete o.unset;let a=o.arr&&o.arr.size?Math.max(...o.arr.keys())+1:0;for(let c of t.array){let l=/^\[([^\]]*)\]=([\s\S]*)$/.exec(c);if(l){let f=this.expandWordSingle(l[2],{assign:!0});o.assoc?o.assoc.set(this.expandWordSingle(l[1]),f):(a=this.arith(this.expandText(l[1])),o.arr.set(a,f),a++);continue}for(let f of this.expandWords([c])){if(o.assoc){this.warn(`${t.name}: ${f}: must use subscript when assigning associative array`);continue}o.arr.set(a++,f)}}o!==r&&(e?this.scopes[this.scopes.length-1]:r?this.scopeOf(t.name):this.scopes[0]).set(t.name,o);return}let s=this.expandWordSingle(t.value,{assign:!0});if(t.index!==null){let r=this.findVar(t.name),i=r&&r.assoc?this.expandWordSingle(t.index):this.arith(this.expandText(t.index));if(t.append){let o=this.getParam(t.name,t.index,!0)??"";s=r&&r.i?String(this.arith(o||"0")+this.arith(s)):o+s}this.setElem(t.name,i,s);return}if(t.append){let r=this.findVar(t.name);r&&r.i?s=String(this.arith(this.getVar(t.name)||"0")+this.arith(s)):s=(this.getVar(t.name)??"")+s}this.setVar(t.name,s,{local:e})}scopeOf(t){for(let e=this.scopes.length-1;e>=0;e--)if(this.scopes[e].has(t))return this.scopes[e];return this.scopes[0]}execSimple(t,e){this.lineno=t.line,this.subStatus=null;let s;try{s=this.expandWords(t.words)}catch(l){if(l instanceof G){if(e[2].write(this.errp()+l.message+`
`),l.fatal)throw new oe(l.status);return l.status}throw l}if(!s.length){try{for(let l of t.assigns)this.assign(l),this.opts.x&&e[2].write(`+ ${l.name}=${Ze(this.getVar(l.name)??"")}
`);if(t.redirs.length){let l=this.applyRedirs(t.redirs,e)}}catch(l){if(l instanceof G){if(e[2].write(this.errp()+l.message+`
`),l.fatal)throw new oe(l.status);return l.status}throw l}return this.subStatus??0}let r;try{r=this.applyRedirs(t.redirs,e)}catch(l){if(l instanceof G)return e[2].write(this.errp()+l.message+`
`),1;throw l}this.opts.x&&r[2].write("+ "+[...t.assigns.map(l=>l.name+"="+Ze(this.expandWordSingle(l.value||""))),...s.map(Ze)].join(" ")+`
`);let i=s[0],o=[],a=this.funcs.has(i);try{for(let l of t.assigns){let f=this.scopeOf(l.name);o.push([l.name,f.has(l.name)?f.get(l.name):null,f]);let u=f.get(l.name);f.set(l.name,u?{...u}:{}),this.assign(l)}}catch(l){if(l instanceof G)return r[2].write(this.errp()+l.message+`
`),1;throw l}let c=this.fds;this.fds=r;try{return this.dispatch(i,s,r,a)}catch(l){if(l instanceof G){if(r[2].write(this.errp()+l.message+`
`),l.fatal)throw new oe(l.status);return l.status}if(l instanceof j)return r[2].write(`${i}: ${P[l.code]||l.code}
`),1;throw l}finally{if(this.fds=c,!Vn.has(i)||a)for(let[l,f,u]of o.reverse())f?u.set(l,f):u.delete(l)}}dispatch(t,e,s,r){if(r)return this.callFunc(t,e,s);if(Q[t])return Q[t](this,e,s);if(t.includes("/"))return this.runScriptFile(t,e.slice(1),s,!0);let i=we[t];if(i){let o=this.cmdCtx(t,e,s),a=i(o);return a===void 0?0:a}return s[2].write(`${this.errp()}${t}: command not found
`),127}cmdCtx(t,e,s){let r=this;return{sh:r,name:t,argv:e,args:e.slice(1),fs:this.fs,cwd:this.cwd,stdin:s[0],out:i=>s[1].write(i),err:i=>s[2].write(i),fds:s,error(i){s[2].write(`${t}: ${i}
`)},fsErr(i,o,a){if(!(o instanceof j))throw o;s[2].write(`${t}: ${a||""}${a?"":i+": "}${P[o.code]||o.code}
`)},exec(i,o){return r.dispatch(i[0],i,o||s,r.funcs.has(i[0]))},step(){r.step()}}}captureRun(t,e,s,r){let i=s?r[1]:new Ie(this.limits,1e6),o=[new ce(e||""),i,r[2]],a=this.clone();a.fds=o;let c=0;try{c=a.run(Re(t),o)}catch(l){if(l instanceof ne)r[2].write(`sh: 1: ${l.message}
`),c=2;else throw l}return{out:s?"":i.text(),status:c}}callFunc(t,e,s){if(this.funcDepth>=200)throw new G(`${t}: maximum function nesting level exceeded (200)`,1,!0);let r=this.funcs.get(t),i=this.pos;this.pos=[this.pos[0],...e.slice(1)],this.scopes.push(new Map([["FUNCNAME",{v:t}]])),this.funcDepth++;let o=this.loopDepth;this.loopDepth=0;try{return this.exec(r,s)}catch(a){if(a instanceof Te)return a.code;throw a}finally{this.pos=i,this.scopes.pop(),this.funcDepth--,this.loopDepth=o}}runScriptFile(t,e,s,r){let i;try{i=this.fs.get(this.cwd,t)}catch(o){return s[2].write(`${this.errp()}${t}: ${P[o.code]||"No such file or directory"}
`),127}return i.t==="d"?(s[2].write(`${this.errp()}${t}: Is a directory
`),126):r&&!this.fs.can(i,1)?(s[2].write(`${this.errp()}${t}: Permission denied
`),126):this.fs.can(i,4)?this.runSource(i.data,t,e,s):(s[2].write(`bash: ${t}: Permission denied
`),126)}runSource(t,e,s,r){let i;try{i=Re(t)}catch(a){if(a instanceof ne)return r[2].write(`${e}: line ${a.line}: ${a.message}
`),2;throw a}let o=new n(this.fs,this.cwd,{name:e,args:s,limits:this.limits});if(o.funcDepth=this.funcDepth+1,o.funcDepth>50)throw new G("maximum nesting level exceeded",1,!0);for(let a of this.scopes)for(let[c,l]of a)l.x&&o.scopes[0].set(c,{...l});return o.rand=this.rand,o.run(i,r)}};function qn(n){let t=0;for(let e=0;e<n.length;e++)if(n[e]==="("||n[e]==="["||n[e]==="{")t++;else if(n[e]===")"||n[e]==="]"||n[e]==="}")t--;else if(n[e]==="?")t++;else if(n[e]===":"&&t>0&&n.slice(0,e).includes("?"))t--;else if(n[e]===":"&&t===0)return[n.slice(0,e),n.slice(e+1)];return[n]}function en(n,t,e,s){let r=n.fs.tryGet(n.cwd,e),i=n.fs.tryGet(n.cwd,s);return t==="-ef"?!!r&&r===i:t==="-nt"?!!r&&(!i||r.mt>i.mt):!!i&&(!r||r.mt<i.mt)}function tn(n,t,e){let s=n.fs,r=()=>s.tryGet(n.cwd,e);switch(t){case"-z":return e==="";case"-n":return e!=="";case"-e":case"-a":return!!r();case"-f":{let i=r();return!!i&&i.t==="f"}case"-d":{let i=r();return!!i&&i.t==="d"}case"-s":{let i=r();return!!i&&(i.t==="d"||i.data.length>0)}case"-r":{let i=r();return!!i&&s.can(i,4)}case"-w":{let i=r();return!!i&&s.can(i,2)}case"-x":{let i=r();return!!i&&s.can(i,1)}case"-L":case"-h":{let i=s.tryLget(n.cwd,e);return!!i&&i.t==="l"}case"-p":case"-S":case"-b":case"-c":case"-g":case"-u":case"-k":case"-t":return!1;case"-O":case"-G":{let i=r();return!!i&&i.owner===U}case"-N":return!1;case"-v":{let i=/^([A-Za-z_]\w*)(?:\[(.*)\])?$/.exec(e);if(!i)return!1;let o=n.findVar(i[1]);return!o||o.unset?!1:i[2]===void 0?n.getVar(i[1])!==void 0:n.getParam(i[1],i[2],!0)!==void 0}case"-o":return!!n.opts[{errexit:"e",nounset:"u",xtrace:"x",pipefail:"pipefail"}[e]]}return!1}var ue=class extends Error{};function Jt(n,t){let e=h=>{let m=String(h).trim();if(!/^[+-]?\d+$/.test(m))throw new ue(`${h}: integer expression expected`);return parseInt(m,10)},s=new Set(["-e","-a","-f","-d","-s","-r","-w","-x","-z","-n","-L","-h","-p","-S","-b","-c","-g","-u","-k","-t","-O","-G","-N","-v","-o"]),r=new Set(["=","==","!=","<",">","-eq","-ne","-lt","-le","-gt","-ge","-nt","-ot","-ef"]),i=(h,m,w)=>{switch(m){case"=":case"==":return h===w;case"!=":return h!==w;case"<":return h<w;case">":return h>w;case"-eq":return e(h)===e(w);case"-ne":return e(h)!==e(w);case"-lt":return e(h)<e(w);case"-le":return e(h)<=e(w);case"-gt":return e(h)>e(w);case"-ge":return e(h)>=e(w);default:return en(n,m,h,w)}},o=(h,m)=>tn(n,h==="-a"?"-e":h,m),a=h=>{switch(h.length){case 0:return!1;case 1:return h[0]!=="";case 2:if(h[0]==="!")return h[1]==="";if(s.has(h[0]))return o(h[0],h[1]);throw new ue(`${h[0]}: unary operator expected`);case 3:if(r.has(h[1]))return i(h[0],h[1],h[2]);if(h[1]==="-a")return h[0]!==""&&h[2]!=="";if(h[1]==="-o")return h[0]!==""||h[2]!=="";if(h[0]==="!")return!a(h.slice(1));if(h[0]==="("&&h[2]===")")return h[1]!=="";throw new ue(`${h[1]}: binary operator expected`);case 4:if(h[0]==="!")return!a(h.slice(1));if(h[0]==="("&&h[3]===")")return a(h.slice(1,3))}return null},c=a(t);if(c!==null)return c;let l=0,f=()=>{let h=u();for(;t[l]==="-o";){l++;let m=u();h=h||m}return h},u=()=>{let h=d();for(;t[l]==="-a";){l++;let m=d();h=h&&m}return h},d=()=>t[l]==="!"?(l++,!d()):g(),g=()=>{if(t[l]==="("){l++;let h=f();if(t[l]!==")")throw new ue("`)' expected");return l++,h}if(l+2<t.length+0&&r.has(t[l+1])){let h=i(t[l],t[l+1],t[l+2]);return l+=3,h}if(s.has(t[l])&&l+1<t.length){let h=o(t[l],t[l+1]);return l+=2,h}if(l>=t.length)throw new ue("argument expected");return t[l++]!==""},p=f();if(l<t.length)throw new ue("too many arguments");return p}function nn(n,t){let e={},s=[],r=1;for(;r<n.length;r++){let i=n[r];if(i==="--"){r++;break}if(!/^-./.test(i))break;let o=null;for(let a=1;a<i.length;a++){let c=i[a],l=t.indexOf(c);if(l<0){o=c;break}if(t[l+1]===":"){e[c]=a+1<i.length?i.slice(a+1):n[++r];break}e[c]=!0}if(o)return{bad:o,flags:e,rest:n.slice(r)}}return s.push(...n.slice(r)),{flags:e,rest:s}}function Un(n,t,e,s){let r=Ne(t),i="",o=0,a=0,c=r.some(f=>typeof f=="object"&&!f.bad),l={num:f=>Xe(f,u=>{s[2].write(`${n.errp()}printf: ${u}: invalid number
`),a=1})};do for(let f of r){if(typeof f=="string"){let[g,p]=se(f,{printf:!0});if(i+=g,p)return[i,a];continue}if(f.bad){i+=f.bad;continue}let u={...f};u.width==="*"?u.width=parseInt(e[o++]??"0",10)||0:u.width=u.width!=null?parseInt(u.width,10):null,u.width!=null&&u.width<0&&(u.flags+="-",u.width=-u.width),u.prec==="*"?u.prec=parseInt(e[o++]??"0",10)||0:u.prec=u.prec!==void 0?u.prec===""?0:parseInt(u.prec,10):null;let d=e[o++];if(u.conv==="b"){let[g,p]=se(String(d??""),{printf:!0,echo:!0});if(i+=pe({...u,conv:"s"},g,l),p)return[i,a];continue}i+=pe(u,d===void 0?/[diouxXfFeEgG]/.test(u.conv)?"0":"":d,l)}while(c&&o<e.length);return[i,a]}function Bn(n,t,e){let s=nn(t,"rsp:a:n:N:d:t:u:e");if(s.bad)return e[2].write(`${n.errp()}read: -${s.bad}: invalid option
`),2;let{flags:r}=s,i=s.rest;r.p!==void 0&&e[2].write(r.p);let o=e[0];if(!o||o.eof){if(r.a)n.assign({name:r.a,array:[]});else for(let u of i.length?i:["REPLY"])n.setVar(u,"");return 1}let a,c=!0;if(r.n!==void 0||r.N!==void 0){let u=parseInt(r.n??r.N,10)||0;for(a="";a.length<u&&!o.eof;){let d=o.readChars(1);if(d===`
`&&r.N===void 0)break;a+=d}}else{let u=r.d!==void 0?o.readUntil(r.d===""?"\0":r.d[0]):o.readLine();if(!u)return 1;if(a=u[0],c=u[1],!r.r){for(;a.endsWith("\\")&&!/\\\\$/.test(a)&&c;){let d=o.readLine();if(!d)break;a=a.slice(0,-1)+d[0],c=d[1]}a=a.replace(/\\(.)/g,"$1").replace(/\\$/,"")}}let l=n.getVar("IFS")??` 	
`;if(r.a){let u=Kt(a,l,1/0),d={arr:new Map(u.map((g,p)=>[p,g]))};return n.scopeOf(r.a).set(r.a,d),c?0:1}if(!i.length)return n.setVar("REPLY",a),c?0:1;for(let u of i)if(!Pn.test(u))return e[2].write(`${n.errp()}read: \`${u}': not a valid identifier
`),1;let f=Kt(a,l,i.length);return i.forEach((u,d)=>n.setVar(u,f[d]??"")),c?0:1}function Kt(n,t,e){let s=[...t].filter(l=>` 	
`.includes(l)).join(""),r=l=>s.includes(l),i=l=>t.includes(l),o=0,a=[],c=n.length;for(;o<c&&r(n[o]);)o++;for(;o<c;){if(a.length===e-1){let f=n.slice(o),u=f.length;for(;u>0&&r(f[u-1]);)u--;return f=f.slice(0,u),a.push(f),a}let l=o;for(;o<c&&!i(n[o]);)o++;for(a.push(n.slice(l,o));o<c&&r(n[o]);)o++;if(o<c&&i(n[o])&&!r(n[o]))for(o++;o<c&&r(n[o]);)o++}return a}function bt(n,t,e,s){let r=1,i={};for(;r<t.length;r++){let l=t[r];if(!/^[-+][aAirxgpfFnlut]+$/.test(l))break;for(let f of l.slice(1))i[f]=l[0]==="-"}let o=t.slice(r);if(i.p||!o.length&&!s){let l=0,f=o.length?o:[...new Set(n.scopes.flatMap(u=>[...u.keys()]))].sort();for(let u of f){let d=n.findVar(u);if(!d){e[2].write(`${n.errp()}declare: ${u}: not found
`),l=1;continue}let g=(d.arr?"a":"")+(d.assoc?"A":"")+(d.i?"i":"")+(d.r?"r":"")+(d.x?"x":"");d.arr?e[1].write(`declare -${g} ${u}=(${[...d.arr.entries()].sort((p,h)=>p[0]-h[0]).map(([p,h])=>`[${p}]="${h.replace(/(["\\$`])/g,"\\$1")}"`).join(" ")})
`):d.assoc?e[1].write(`declare -${g} ${u}=(${[...d.assoc.entries()].map(([p,h])=>`[${p}]="${h.replace(/(["\\$`])/g,"\\$1")}" `).join("")})
`):e[1].write(`declare -${g||"-"} ${u}${d.v!==void 0?`="${d.v.replace(/(["\\$`])/g,"\\$1")}"`:""}
`)}return l}if(i.f||i.F){for(let l of o)if(!n.funcs.has(l))return 1;if(!o.length)for(let l of[...n.funcs.keys()].sort())e[1].write(`declare -f ${l}
`);return 0}let a=s||n.funcDepth>0&&!i.g,c=0;for(let l of o){let f=/^([A-Za-z_]\w*)(?:\[([^\]]*)\])?(\+?=)?([\s\S]*)$/.exec(l);if(!f){e[2].write(`${n.errp()}${s?"local":"declare"}: \`${l}': not a valid identifier
`),c=1;continue}let[,u,d,g,p]=f,h=a?n.scopes[n.scopes.length-1]:n.scopes[0],m=h.get(u);if(m||(m=a?{unset:!0}:n.findVar(u)||{unset:!0},(a||!n.findVar(u))&&h.set(u,m)),i.a&&!m.arr&&!m.assoc&&(m.arr=new Map,m.v!==void 0&&!m.unset&&m.arr.set(0,m.v),delete m.v),i.A&&!m.assoc&&(m.assoc=new Map,delete m.arr,delete m.v),i.i!==void 0&&(m.i=i.i),i.x!==void 0&&(m.x=i.x),i.l&&(m.lower=!0),i.u&&(m.upper=!0),g)if(delete m.unset,p.startsWith("(")&&p.endsWith(")")&&!d){let v=new de(p.slice(1,-1)+")").readArrayLiteral();m.assoc?g!=="+="&&(m.assoc=new Map):m.arr=m.arr&&g==="+="?m.arr:new Map;let $=n.findVar(u);n.assign({name:u,array:v,append:!0},a)}else if(d!==void 0)n.setElem(u,m.assoc?d:n.arith(d),p);else{let w=p;m.i&&(w=String(n.arith(w||"0"))),m.lower&&(w=w.toLowerCase()),m.upper&&(w=w.toUpperCase()),g==="+="&&(w=(m.v??"")+w),m.arr?m.arr.set(0,w):m.assoc?m.assoc.set("0",w):m.v=w}i.r&&(m.r=!0)}return c}var Q={":":()=>0,true:()=>0,false:()=>1,echo(n,t,e){let s=1,r=!0,i=!1;for(;s<t.length;s++){let a=t[s];if(!/^-[neE]+$/.test(a))break;for(let c of a.slice(1))c==="n"?r=!1:c==="e"?i=!0:i=!1}let o=t.slice(s).join(" ");if(i){let[a,c]=se(o,{echo:!0});if(o=a,c)return e[1].write(o),0}return e[1].write(o+(r?`
`:"")),0},printf(n,t,e){let s=1,r=null;if(t[s]==="-v"&&(r=t[s+1],s+=2),t[s]==="--"&&s++,s>=t.length)return e[2].write(`${n.errp()}printf: usage: printf [-v var] format [arguments]
`),2;let[i,o]=Un(n,t[s],t.slice(s+1),e);return r?n.setVar(r,i):e[1].write(i),o},cd(n,t,e){let s=t.slice(1).filter(a=>a!=="-L"&&a!=="-P");if(s.length>1)return e[2].write(`${n.errp()}cd: too many arguments
`),1;let r=s[0];if(r===void 0&&(r=n.getVar("HOME"),r===void 0))return e[2].write(`${n.errp()}cd: HOME not set
`),1;if(r==="")return 0;let i=!1;r==="-"&&(r=n.getVar("OLDPWD")||n.cwd,i=!0);let o;try{o=n.fs.get(n.cwd,r)}catch(a){return e[2].write(`${n.errp()}cd: ${r}: ${P[a.code]||a.code}
`),1}return o.t!=="d"?(e[2].write(`${n.errp()}cd: ${r}: Not a directory
`),1):n.fs.can(o,1)?(n.setVar("OLDPWD",n.cwd),n.cwd=n.fs.abs(n.cwd,r),n.setVar("PWD",n.cwd),i&&e[1].write(n.cwd+`
`),0):(e[2].write(`${n.errp()}cd: ${r}: Permission denied
`),1)},pwd(n,t,e){return e[1].write(n.cwd+`
`),0},export(n,t,e){let s=t.slice(1).filter(i=>!/^-[fnp]$/.test(i));if(!s.length){for(let i of n.scopes)for(let[o,a]of i)a.x&&!a.unset&&e[1].write(`declare -x ${o}="${a.v??""}"
`);return 0}let r=0;for(let i of s){let o=/^([A-Za-z_]\w*)(\+?=)?([\s\S]*)$/.exec(i);if(!o){e[2].write(`${n.errp()}export: \`${i}': not a valid identifier
`),r=1;continue}o[2]&&n.setVar(o[1],o[2]==="+="?(n.getVar(o[1])??"")+o[3]:o[3]);let a=n.findVar(o[1]);a||(a={unset:!0},n.scopes[0].set(o[1],a)),a.x=!0}return r},readonly(n,t,e){let s=0;for(let r of t.slice(1).filter(i=>!/^-[apf]$/.test(i))){let i=/^([A-Za-z_]\w*)(=([\s\S]*))?$/.exec(r);if(!i){e[2].write(`${n.errp()}readonly: \`${r}': not a valid identifier
`),s=1;continue}i[2]&&n.setVar(i[1],i[3]);let o=n.findVar(i[1]);o||(o={unset:!0},n.scopes[0].set(i[1],o)),o.r=!0}return s},unset(n,t,e){let s=!1,r=0;for(let i of t.slice(1)){if(i==="-f"){s=!0;continue}if(i==="-v"){s=!1;continue}if(s){n.funcs.delete(i);continue}let o=/^([A-Za-z_]\w*)(?:\[(.*)\])?$/.exec(i);if(!o){e[2].write(`${n.errp()}unset: \`${i}': not a valid identifier
`),r=1;continue}let a=n.findVar(o[1]);if(a&&a.r){e[2].write(`${n.errp()}unset: ${o[1]}: cannot unset: readonly variable
`),r=1;continue}if(o[2]!==void 0){if(a&&a.arr){let c=n.arith(o[2]);c<0&&(c+=a.arr.size?Math.max(...a.arr.keys())+1:0),a.arr.delete(c)}else a&&a.assoc?a.assoc.delete(n.expandWordSingle(o[2])):a&&n.arith(o[2])===0&&(a.unset=!0);continue}if(!a){n.funcs.has(o[1])&&n.funcs.delete(o[1]);continue}for(let c=n.scopes.length-1;c>=0;c--)if(n.scopes[c].has(o[1])){c>0?n.scopes[c].set(o[1],{unset:!0}):n.scopes[c].delete(o[1]);break}}return r},local(n,t,e){return n.funcDepth===0?(e[2].write(`${n.errp()}local: can only be used in a function
`),1):bt(n,t,e,!0)},declare(n,t,e){return bt(n,t,e,!1)},typeset(n,t,e){return bt(n,t,e,!1)},read:Bn,mapfile(n,t,e){let s=nn(t,"tn:s:d:O:u:C:c:"),r=s.rest[0]||"MAPFILE",i=e[0],o=new Map,a=0,c=parseInt(s.flags.s||"0",10),l=parseInt(s.flags.n||"0",10),f,u=0;for(;i&&(f=i.readLine())&&!(!(u++<c)&&(o.set(a++,f[0]+(s.flags.t||!f[1]?"":`
`)),l&&a>=l)););return n.scopeOf(r).set(r,{arr:o}),0},test(n,t,e){try{return Jt(n,t.slice(1))?0:1}catch(s){if(s instanceof ue)return e[2].write(`${n.errp()}test: ${s.message}
`),2;throw s}},"["(n,t,e){if(t[t.length-1]!=="]")return e[2].write(`${n.errp()}[: missing \`]'
`),2;try{return Jt(n,t.slice(1,-1))?0:1}catch(s){if(s instanceof ue)return e[2].write(`${n.errp()}[: ${s.message}
`),2;throw s}},exit(n,t,e){let s=n.status;throw t[1]!==void 0&&(/^[+-]?\d+$/.test(t[1])?s=(parseInt(t[1],10)%256+256)%256:(e[2].write(`${n.errp()}exit: ${t[1]}: numeric argument required
`),s=2)),new oe(s)},return(n,t,e){if(n.funcDepth===0)return e[2].write(`${n.errp()}return: can only \`return' from a function or sourced script
`),1;let s=n.status;throw t[1]!==void 0&&(/^[+-]?\d+$/.test(t[1])?s=(parseInt(t[1],10)%256+256)%256:(e[2].write(`${n.errp()}return: ${t[1]}: numeric argument required
`),s=2)),new Te(s)},break(n,t,e){if(!n.loopDepth)return e[2].write(`${n.errp()}break: only meaningful in a \`for', \`while', or \`until' loop
`),0;let s=t[1]!==void 0?parseInt(t[1],10):1;if(!(s>=1))return e[2].write(`${n.errp()}break: ${t[1]}: loop count out of range
`),1;throw new Ee(Math.min(s,n.loopDepth))},continue(n,t,e){if(!n.loopDepth)return e[2].write(`${n.errp()}continue: only meaningful in a \`for', \`while', or \`until' loop
`),0;let s=t[1]!==void 0?parseInt(t[1],10):1;if(!(s>=1))return e[2].write(`${n.errp()}continue: ${t[1]}: loop count out of range
`),1;throw new Me(Math.min(s,n.loopDepth))},shift(n,t,e){let s=t[1]!==void 0?parseInt(t[1],10):1;return isNaN(s)||s<0?(e[2].write(`${n.errp()}shift: ${t[1]}: numeric argument required
`),1):s>n.pos.length-1?1:(n.pos.splice(1,s),0)},set(n,t,e){let s=t.slice(1);if(!s.length){let i=[...new Set(n.scopes.flatMap(o=>[...o.keys()]))].sort();for(let o of i){let a=n.getVar(o);a!==void 0&&e[1].write(`${o}=${Ze(a)}
`)}return 0}let r=0;for(;r<s.length;r++){let i=s[r];if(i==="--")return r++,n.pos=[n.pos[0],...s.slice(r)],0;if(i==="-o"||i==="+o"){let o=i==="-o",a=s[++r],c={errexit:"e",nounset:"u",xtrace:"x",pipefail:"pipefail",noglob:"noglob"};if(!c[a]){if(a===void 0){for(let[l,f]of Object.entries(c))e[1].write(`${l.padEnd(15)}	${n.opts[f]?"on":"off"}
`);continue}return e[2].write(`${n.errp()}set: ${a}: invalid option name
`),1}n.opts[c[a]]=o;continue}if(/^[-+][euxfvhBCHPTabkmnpt]+$/.test(i)){for(let o of i.slice(1))"eux".includes(o)&&(n.opts[o]=i[0]==="-"),o==="f"&&(n.opts.noglob=i[0]==="-");continue}break}return r<s.length&&(n.pos=[n.pos[0],...s.slice(r)]),0},let(n,t,e){if(t.length<2)return e[2].write(`${n.errp()}let: expression expected
`),1;let s=0;for(let r of t.slice(1))s=n.arith(r);return s!==0?0:1},eval(n,t,e){let s=t.slice(1).join(" ");if(!s.trim())return 0;let r;try{r=Re(s)}catch(i){if(i instanceof ne)return e[2].write(`${n.errp()}eval: ${i.message}
`),2;throw i}return n.execList(r,e)},source(n,t,e){if(!t[1])return e[2].write(`${n.errp()}source: filename argument required
`),2;let s;try{s=n.fs.readFile(n.cwd,t[1])}catch(o){return e[2].write(`${n.errp()}${t[1]}: ${P[o.code]||o.code}
`),1}let r;try{r=Re(s)}catch(o){if(o instanceof ne)return e[2].write(`${t[1]}: line ${o.line}: ${o.message}
`),2;throw o}let i=n.pos;t.length>2&&(n.pos=[n.pos[0],...t.slice(2)]),n.funcDepth++;try{return n.execList(r,e)}catch(o){if(o instanceof Te)return o.code;throw o}finally{n.funcDepth--,n.pos=i}},type(n,t,e){let s=0,r=t[1]==="-t",i=t.slice(r?2:1);for(let o of i){let a=["if","then","else","elif","fi","for","while","until","do","done","case","esac","function","[[","]]","{","}","!","in"];n.funcs.has(o)?e[1].write(r?`function
`:`${o} is a function
`):a.includes(o)?e[1].write(r?`keyword
`:`${o} is a shell keyword
`):Q[o]?e[1].write(r?`builtin
`:`${o} is a shell builtin
`):we[o]?e[1].write(r?`file
`:`${o} is /usr/bin/${o}
`):(e[2].write(`${n.errp()}type: ${o}: not found
`),s=1)}return s},command(n,t,e){if(t[1]==="-v"||t[1]==="-V"){let r=0;for(let i of t.slice(2))n.funcs.has(i)||Q[i]?e[1].write(i+`
`):we[i]?e[1].write("/usr/bin/"+i+`
`):r=1;return r}let s=t.slice(1);return s.length?Q[s[0]]?Q[s[0]](n,s,e):n.dispatch(s[0],s,e,!1):0},builtin(n,t,e){let s=t.slice(1);return s.length?Q[s[0]]?Q[s[0]](n,s,e):(e[2].write(`${n.errp()}builtin: ${s[0]}: not a shell builtin
`),1):0},bash(n,t,e){return Qt(n,t,e)},sh(n,t,e){return Qt(n,t,e)},getopts(n,t,e){let s=t[1],r=t[2];if(!s||!r)return e[2].write(`${n.errp()}getopts: usage: getopts optstring name [arg ...]
`),2;let i=t.length>3?t.slice(3):n.pos.slice(1),o=parseInt(n.getVar("OPTIND")||"1",10),a=n._optsub||1,c=s[0]===":",l=c?s.slice(1):s,f=i[o-1];if(f===void 0||f==="--"&&(n.setVar("OPTIND",String(o+1)),!0)||!/^-./.test(f))return n.setVar(r,"?"),n._optsub=1,f!=="--"&&n.setVar("OPTIND",String(o)),1;let u=f[a],d=()=>{a+1<f.length?n._optsub=a+1:(n._optsub=1,o++)},g=l.indexOf(u);return g<0?(n.setVar(r,"?"),c?n.setVar("OPTARG",u):(e[2].write(`${n.scriptName}: illegal option -- ${u}
`),n.setVar("OPTARG","")),d(),n.setVar("OPTIND",String(o)),0):(n.setVar(r,u),l[g+1]===":"?a+1<f.length?(n.setVar("OPTARG",f.slice(a+1)),o++,n._optsub=1):i[o]!==void 0?(n.setVar("OPTARG",i[o]),o+=2,n._optsub=1):(c?(n.setVar(r,":"),n.setVar("OPTARG",u)):(e[2].write(`${n.scriptName}: option requires an argument -- ${u}
`),n.setVar(r,"?")),o++,n._optsub=1):(n.setVar("OPTARG",""),d()),n.setVar("OPTIND",String(o)),0)},wait:()=>0,trap:()=>0,shopt:()=>0,alias(n,t,e){return t.length>1&&e[2].write(`${n.errp()}alias: aliases are not available in this practice lab
`),t.length>1?1:0},unalias:()=>0,hash:()=>0,exec(n,t,e){if(t.length<2)return 0;let s=n.dispatch(t[1],t.slice(1),e,n.funcs.has(t[1]));throw new oe(s)},history:()=>0,umask(n,t,e){let s=n.fs,r=t.slice(1),i=l=>["u","g","o"].map((f,u)=>f+"="+["r","w","x"].filter((d,g)=>!(l&4>>g<<3*(2-u))).join("")).join(",");if(!r.length||r.length===1&&r[0]==="-S"||r.length===1&&r[0]==="-p")return e[1].write((r[0]==="-S"?i(s.umask):(r[0]==="-p"?"umask ":"")+s.umask.toString(8).padStart(4,"0"))+`
`),0;let o=r[r.length-1];if(/^[0-7]{1,4}$/.test(o))return s.umask=parseInt(o,8)&511,0;let a=s.umask,c=!0;for(let l of o.split(",")){let f=/^([ugoa]*)([=+-])([rwx]*)$/.exec(l);if(!f){c=!1;break}let u=(f[1]||"a").replace("a","ugo"),d=0;for(let g of u){let p=g==="u"?6:g==="g"?3:0,h=0;for(let m of f[3])h|=m==="r"?4:m==="w"?2:1;d|=h<<p,f[2]==="="&&(a|=7<<p)}f[2]==="-"?a|=d:a&=~d}return c?(s.umask=a&511,0):(e[2].write(`${n.errp()}umask: \`${o}': invalid symbolic mode operator
`),1)},times(n,t,e){return e[1].write(`0m0.000s 0m0.000s
0m0.000s 0m0.000s
`),0},help(n,t,e){return e[1].write(`Saarthi practice lab \u2014 bash 5.2 emulator. Try: ls, cd, cat, grep, sort, awk, sed, find, for/while loops, if/case, functions.
`),0},pushd(n,t,e){n.dirStack=n.dirStack||[];let s=n.cwd,r=Q.cd(n,["cd",t[1]||_],e);return r||(n.dirStack.unshift(s),e[1].write([n.cwd,...n.dirStack].map(i=>i.replace(_,"~")).join(" ")+`
`)),r},popd(n,t,e){if(n.dirStack=n.dirStack||[],!n.dirStack.length)return e[2].write(`${n.errp()}popd: directory stack empty
`),1;let s=n.dirStack.shift(),r=Q.cd(n,["cd",s],e);return r||e[1].write([n.cwd,...n.dirStack].map(i=>i.replace(_,"~")).join(" ")+`
`),r},dirs(n,t,e){return e[1].write([n.cwd,...n.dirStack||[]].map(s=>s.replace(_,"~")).join(" ")+`
`),0}};Q["."]=Q.source;Q.readarray=Q.mapfile;function Qt(n,t,e){let s=1,r=null,i={};for(;s<t.length;s++){let f=t[s];if(f==="-c"){r=t[++s]??"",s++;break}if(/^-[euxn]+$/.test(f)){for(let u of f.slice(1))i[u]=!0;continue}if(f==="--"){s++;break}break}if(r!==null){let f;try{f=Re(r)}catch(d){if(d instanceof ne)return e[2].write(`bash: -c: line ${d.line}: ${d.message}
`),2;throw d}let u=new Ve(n.fs,n.cwd,{name:t[s]||"bash",args:t.slice(s+1),limits:n.limits});for(let d of n.scopes)for(let[g,p]of d)p.x&&u.scopes[0].set(g,{...p});return Object.assign(u.opts,{e:!!i.e,u:!!i.u,x:!!i.x}),u.run(f,e)}let o=t[s];if(o===void 0){let f=e[0]?e[0].readAll():"";return n.runSource(f,"bash",[],e)}let a;try{a=n.fs.get(n.cwd,o)}catch(f){return e[2].write(`${t[0]}: ${o}: ${P[f.code]||f.code}
`),127}if(a.t==="d")return e[2].write(`${t[0]}: ${o}: Is a directory
`),126;if(i.n)try{return De(a.data),0}catch(f){if(f instanceof ne)return e[2].write(`${o}: line ${f.line}: ${f.message}
`),2;throw f}let c;try{c=Re(a.data)}catch(f){if(f instanceof ne)return e[2].write(`${o}: line ${f.line}: ${f.message}
`),2;throw f}let l=new Ve(n.fs,n.cwd,{name:o,args:t.slice(s+1),limits:n.limits});for(let f of n.scopes)for(let[u,d]of f)d.x&&l.scopes[0].set(u,{...d});return Object.assign(l.opts,{e:!!i.e,u:!!i.u,x:!!i.x}),l.run(c,e)}var Gn="1.0.0",sn={maxSteps:1e6,ms:1500};function rn(n){if(Array.isArray(n))return n.map(String);if(n=String(n??"").trim(),!n)return[];let t=[],e=/"((?:\\.|[^"\\])*)"|'([^']*)'|((?:\\.|[^\s"'])+)|(\s+)/g,s=null,r;for(;r=e.exec(n);){if(r[4]!==void 0){s!==null&&t.push(s),s=null;continue}let i=r[1]!==void 0?r[1].replace(/\\(["\\$`])/g,"$1"):r[2]!==void 0?r[2]:r[3].replace(/\\(.)/g,"$1");s=(s??"")+i}return s!==null&&t.push(s),t}var _n=n=>(n=String(n??"").replace(/\r/g,"").replace(/\\n/g,`
`),n&&!n.endsWith(`
`)?n+`
`:n);function on(n,t){let e=String(n).replace(/\r/g,"").split(`
`);for(let i=0;i<e.length;i++){let o=e[i].replace(/#.*$/,"");if(/^\s*(if|elif)\b/.test(o)&&/[^;\s]\s+then\b/.test(o)&&!/;\s*then\b/.test(o))return`line ${i+1}: put a ; (or a newline) before then \u2014 e.g.  if [ "$x" -gt 5 ]; then`;if(/^\s*(while|until|for)\b/.test(o)&&/[^;\s]\s+do\b/.test(o)&&!/;\s*do\b/.test(o))return`line ${i+1}: put a ; (or a newline) before do \u2014 e.g.  for f in *.txt; do`;if(/^\s*if\s*\[[^ \]]/.test(o)||/\S\]\s*;?\s*then/.test(o)&&/\[/.test(o)&&!/\s\]/.test(o))return`line ${i+1}: [ ] need spaces inside \u2014 e.g.  if [ "$a" -gt 5 ]; then`}let s=e[t.line-2]||"";if(/near unexpected token/.test(t.message)&&/^\s*(for|while|until)\b/.test(s)&&!/\bdo\b/.test(s))return`line ${t.line-1}: the loop needs "do" \u2014 e.g.  for i in 1 2 3; do`;if(/near unexpected token/.test(t.message)&&/^\s*(if|elif)\b/.test(s)&&!/\bthen\b/.test(s))return`line ${t.line-1}: the if needs "then" \u2014 e.g.  if [ "$x" -gt 5 ]; then`;let r=/unexpected token `(\w+)'/.exec(t.message);if(r&&r[1]==="fi")return"check that every if has a matching then (with ; before it) and a non-empty body";if(r&&r[1]==="done")return'check that every loop has "do" (with ; before it) and a non-empty body';if(r&&r[1]==="else")return"if \u2026 then \u2026 else \u2026 fi \u2014 the then-part must not be empty";if(/unexpected end of file/.test(t.message)){let i=String(n),o=a=>(i.match(a)||[]).length;if(o(/(^|[\s;])if\s/g)>o(/(^|[\s;])fi\b/g))return"an if is missing its closing fi";if(o(/(^|[\s;])(for|while|until)\s/g)>o(/(^|[\s;])done\b/g))return"a loop is missing its closing done";if(o(/(^|[\s;])case\s/g)>o(/(^|[\s;])esac\b/g))return"a case is missing its closing esac";if(o(/\{/g)>o(/\}/g))return"a { is missing its closing }"}return/matching `"'/.test(t.message)?'a double quote " is not closed':/matching `''/.test(t.message)?"a single quote ' is not closed":null}function Et(n){let t=n.snapshot(),e=new Map;for(let[s,r]of t)(s===_||s.startsWith(_+"/")||s==="/tmp"||s.startsWith("/tmp/")||s.startsWith("/.hdfs/")&&s!=="/.hdfs/user"&&s!=="/.hdfs/user/student"&&s!=="/.hdfs/tmp")&&e.set(s,r);return e}var qe=n=>n===_?"~":n.startsWith(_+"/")?n.slice(_.length+1):n===HDFS_DIR||n.startsWith(HDFS_DIR+"/")?"hdfs:"+(n.slice(6)||"/"):n,HDFS_DIR="/.hdfs",ee=n=>String(n??"").replace(/\r/g,"").split(`
`).map(t=>t.replace(/[ \t]+$/,"")).join(`
`).replace(/\n+$/,""),st=(n,t)=>!n||!t?!n&&!t:n.t!==t.t?!1:n.t==="l"?n.real===t.real:(n.mode&511)!==(t.mode&511)||n.t==="f"&&(n.nl||1)!==(t.nl||1)?!1:n.t==="d"||ee(n.data)===ee(t.data),Fe=(n,t=12)=>{if(!n)return null;if(n.t==="d")return{type:"dir",mode:me({t:"d",mode:n.mode})};if(n.t==="l")return{type:"link",mode:"lrwxrwxrwx",size:re(n.data),lines:1,text:"\u2192 "+n.data};if(n.data.startsWith("SAARTHI-ARCHIVE ")||n.data.startsWith(`SAARTHI-GZIP
`)){let s=n.data.split(`
`).filter(Boolean).length-1;return{type:"file",mode:me({t:"f",mode:n.mode}),size:re(n.data),lines:1,text:n.data.startsWith("SAARTHI-GZIP")?"(gzip-compressed data)":`(${n.data.slice(16,n.data.indexOf(`
`))} archive, ${s} entr${s===1?"y":"ies"})`+(n.nl>1?`
(${n.nl} hard links)`:"")}}let e=n.data.split(`
`);return e[e.length-1]===""&&e.pop(),{type:"file",mode:me({t:"f",mode:n.mode}),size:re(n.data),lines:e.length,text:e.slice(0,t).join(`
`)+(e.length>t?`
\u2026 (${e.length-t} more lines)`:"")+(n.nl>1?`
(hard link: ${n.nl} names for this file)`:"")}};function rt(n,t,e={}){let s;try{s=Ye(e.overlay?[n,e.overlay]:[n])}catch(m){return{ok:!1,stdout:"",stderr:"",exit:1,error:{message:"Question file system is invalid: "+m.message}}}let{fs:r,cwd:i}=s,o=Et(r),a={steps:0,maxSteps:e.maxSteps||sn.maxSteps,deadline:Date.now()+(e.ms||sn.ms)},c=new Ie(a,2e5),l=new Ie(a,5e4),f=e.name||"script.sh",u;try{u=De(t)}catch(m){if(m instanceof ne){let w=on(t,m),v=String(t).replace(/\r/g,"").split(`
`)[m.line-1],$=/near unexpected token/.test(m.message)&&v!==void 0?`${f}: line ${m.line}: \`${v}'
`:"";return{ok:!1,stdout:"",stderr:`${f}: line ${m.line}: ${m.message}
${$}`,exit:2,error:{message:`${f}: line ${m.line}: ${m.message}`,line:m.line,col:m.col,hint:w,syntax:!0},before:o,after:o,fs:r,cwd:i}}throw m}let d=new Ve(r,i,{args:rn(e.args),limits:a,name:f}),g=0,p=null;try{g=d.run(u,[new ce(_n(e.stdin),!0),c,l])}catch(m){if(m instanceof ie)p=m.message,g=124;else if(m instanceof Pe)g=141;else if(m instanceof RangeError)p="recursion",g=124;else throw m}let h={ok:!p,stdout:c.text(),stderr:l.text(),exit:g,before:o,after:Et(r),fs:r,cwd:d.cwd,steps:a.steps};if(p){let m=p==="output"?"\u26A0 Too much output (limit reached) \u2014 check for a loop that never ends.":p==="memory"?"\u26A0 Out of memory \u2014 a variable, file or brace expansion grew too large.":p==="recursion"?"\u26A0 Too much recursion \u2014 a function keeps calling itself.":"\u23F1 Your commands took too long \u2014 check for an infinite loop (while true / a condition that never changes).";h.error={message:m,limit:!0}}return h}function Mt(n,t){let e=[],s=new Set([...n.keys(),...t.keys()]);for(let r of[...s].sort()){let i=n.get(r),o=t.get(r);if(st(i,o)&&(!i||i.t==="d"||i.data===o.data))continue;let a=i?o?i.t===o.t&&(i.t==="d"||ee(i.data)===ee(o.data))&&i.mode!==o.mode?"mode":"modified":"deleted":"added";e.push({path:qe(r),kind:a,...o?{after:Fe(o)}:{},...i&&a==="mode"?{before:Fe(i)}:{}})}return e}function Zn(n,t,e={}){let s=rt(n,t,e);return{ok:s.ok,stdout:s.stdout,stderr:s.stderr,exit:s.exit,error:s.error||null,cwd:s.cwd?qe(s.cwd):"~",changes:s.before&&s.after?Mt(s.before,s.after):[]}}function Hn(n,t){if(n.length*t.length>25e4){let s=0;for(let r=0;r<Math.min(n.length,t.length);r++)n[r]===t[r]&&s++;return s}let e=Array.from({length:n.length+1},()=>new Int32Array(t.length+1));for(let s=n.length-1;s>=0;s--)for(let r=t.length-1;r>=0;r--)e[s][r]=n[s]===t[r]?e[s+1][r+1]+1:Math.max(e[s+1][r],e[s][r+1]);return e[0][0]}function Yn(n,t,e){let s=ee(n),r=ee(t);if(s===r)return 1;let i=s===""?[]:s.split(`
`),o=r===""?[]:r.split(`
`);if(!e){let c=[...i].sort().join(`
`),l=[...o].sort().join(`
`);if(c===l)return 1}if(!i.length||!o.length)return 0;let a;if(e)a=Hn(i,o);else{let c=new Map;i.forEach(l=>c.set(l,(c.get(l)||0)+1)),a=0,o.forEach(l=>{let f=c.get(l);f&&(a++,c.set(l,f-1))})}return Math.min(.95,a/Math.max(i.length,o.length))}function Xn(n,t,e){let s=new Set([...n.keys(),...t.keys(),...e.keys()]),r=[],i=[],o=0,a=0;for(let c of s){let l=n.get(c),f=t.get(c),u=e.get(c);!st(l,f)?(r.push(c),st(u,f)?o++:i.push({path:qe(c),status:f?u?u.t!==f.t?f.t==="l"?"should be a symbolic link (ln -s)":u.t==="l"?"should be a real file, not a symbolic link":"wrong type":u.t==="l"?"the link points to the wrong place":u.t==="f"&&(u.nl||1)!==(f.nl||1)?(f.nl||1)>1?"should be a hard link (ln), not a copy":"should not be hard-linked":(u.mode&511)!==(f.mode&511)&&(u.t==="d"||ee(u.data)===ee(f.data))?"wrong permissions":"wrong content":"missing":"should not be here any more (move or delete it)",expected:Fe(f),actual:Fe(u)})):st(l,u)||(a++,i.push({path:qe(c),status:u?l?"changed but should stay the same":"not expected":"deleted but should stay",expected:Fe(f),actual:Fe(u)}))}return r.length?{partial:o/(r.length+a),diffs:i,required:r.length}:{partial:a?0:1,diffs:i,required:0}}function Jn(n,t,e,s={}){let r=[],i=null;for(let o of e||[]){let a={description:o.description||""};if(i){r.push({...a,passed:!1,partial:0,error:!0,output:i});continue}let c={stdin:o.stdin,args:o.args,overlay:o.seed||null,maxSteps:s.maxSteps,ms:s.ms},CK=o.check?"\n:\necho @@SAARTHI-CHECK@@\n"+String(o.check):"",l=rt(n,String(o.refQuery||"")+CK,c);if(l.error){r.push({...a,passed:!1,partial:0,error:!0,output:"Reference answer failed: "+l.error.message});continue}let f=rt(n,t+CK,c);if(CK){l={...l,stdout:gCk(l.stdout)};f={...f,stdout:gCk(f.stdout)}}let u=Mt(l.before,l.after),d=CK?"output":o.mode;d!=="output"&&d!=="state"&&d!=="both"&&(d=u.length?ee(l.stdout)?"both":"state":"output");let g=o.orderMatters!==!1,p={...a,mode:d};if(p.actualDisplay={stdout:xt(f.stdout),stderr:xt(f.stderr,2e3),exit:f.exit,changes:f.before?Mt(f.before,f.after):[]},p.expectedDisplay={stdout:xt(l.stdout),exit:l.exit,changes:u},f.error){p.passed=!1,p.partial=0,p.error=!0,p.output=f.error.message+(f.error.hint?`
\u{1F4A1} ${f.error.hint}`:""),(f.error.limit||f.error.syntax)&&(i=p.output),r.push(p);continue}let h=1,m=1;if((d==="output"||d==="both")&&(h=Yn(l.stdout,f.stdout,g)),d==="state"||d==="both"){let $=Xn(l.before,l.after,f.after);m=$.partial,$.diffs.length&&(p.diffs=$.diffs)}let w=d==="both"?(h+m)/2:d==="output"?h:m,v=h===1&&m===1;o.checkExit&&l.exit!==f.exit&&(v=!1,w=Math.min(w,.5),p.hint=`exit status should be ${l.exit} (yours: ${f.exit})`),!v&&w>=1&&(w=.95),p.passed=v,p.partial=Math.round(w*100)/100,p.error=!1,!v&&!p.hint&&(d==="output"||d==="both")&&h<1&&(ee(f.stdout)===""&&f.stderr?p.hint="Your commands printed errors \u2014 see stderr.":g?[...ee(l.stdout).split(`
`)].sort().join(`
`)===[...ee(f.stdout).split(`
`)].sort().join(`
`)?p.hint="Right lines, wrong order \u2014 check your sort.":ee(l.stdout).toLowerCase()===ee(f.stdout).toLowerCase()?p.hint="Only upper/lower case differs.":ee(l.stdout).replace(/\s+/g," ")===ee(f.stdout).replace(/\s+/g," ")&&(p.hint="Only spacing differs \u2014 check spaces / tabs / line breaks."):p.hint=null),r.push(p)}return r}var xt=(n,t=6e3)=>(n=String(n??""),n.length>t?n.slice(0,t)+`
\u2026 (output truncated)`:n),Kn=()=>new Set([...Object.keys(Q),...Object.keys(we),"if","then","else","elif","fi","for","while","until","do","done","case","esac","function","in","[[","]]","{","}","!","time"]);function Qn(n,t){let e=[],s=String(t??""),r=s.replace(/\r/g,"").split(`
`),i=(u,d,g)=>({from:{line:u,col:d},to:{line:u,col:d+Math.max(1,g)}}),o;try{o=De(s)}catch(u){if(!(u instanceof ne))throw u;let d=on(s,u),g=Math.min(u.line,r.length);return e.push({...i(g,Math.max(0,Math.min(u.col,(r[g-1]||"").length-1)),1),severity:"error",message:u.message+(d?` \u2014 ${d}`:"")}),e}let a=Kn(),c=new Set,l=(u,d)=>{if(!(!u||typeof u!="object")){d(u);for(let g of Object.values(u))Array.isArray(g)?g.forEach(p=>l(p,d)):(g&&typeof g=="object"&&g.type!==void 0||g&&typeof g=="object"&&!Array.isArray(g))&&l(g,d)}};l(o,u=>{u.type==="func"&&c.add(u.name)});let f=(u,d)=>{let p=(r[u-1]||"").indexOf(d);return p<0?0:p};return l(o,u=>{if(u.type==="simple"){let d=u.words;if(u.assigns.length&&d.length&&u.assigns[u.assigns.length-1].value===""&&!u.assigns[u.assigns.length-1].array&&/^\S/.test(d[0])&&!a.has(d[0])&&/[=]\s+\S/.test(r[u.line-1]||"")){let p=u.assigns[u.assigns.length-1];e.push({...i(u.line,f(u.line,p.name+"="),p.name.length+1),severity:"error",message:`No space after = in an assignment: write ${p.name}=${d[0]}`})}if(!d.length)return;let g=d[0];if(d.length>1&&/^[A-Za-z_]\w*$/.test(g)&&(d[1]==="="||/^=[^=]/.test(d[1]))&&!a.has(g)){e.push({...i(u.line,f(u.line,g),g.length),severity:"error",message:`No spaces around = in an assignment: write ${g}=${d[1]==="="?d[2]||"value":d[1].slice(1)}`});return}if(/^\$[A-Za-z_]\w*=/.test(g)){e.push({...i(u.line,f(u.line,g),g.length),severity:"error",message:`Don't put $ on the left of an assignment: write ${g.slice(1)}`});return}if(/^\[[^[]/.test(g)||g.startsWith("[[")&&g.length>2){e.push({...i(u.line,f(u.line,g),g.length),severity:"error",message:`Put a space after ${g.startsWith("[[")?"[[":"["} \u2014 e.g.  [ "$x" -gt 5 ]`});return}if(g==="["&&d.length>1&&d[d.length-1]!=="]"){let p=d[d.length-1];e.push({...i(u.line,f(u.line,p),p.length),severity:"error",message:/\]$/.test(p)?"Put a space before the closing ]":"Missing closing ]"});return}if(g==="[")for(let p=1;p<d.length-1;p++)/^-(eq|ne|lt|le|gt|ge)$/.test(d[p])&&/^[A-Za-z]+$/.test(d[p+1]||"")&&d[p+1]!=="]"&&e.push({...i(u.line,f(u.line,d[p+1]),d[p+1].length),severity:"warning",message:`${d[p]} compares numbers \u2014 did you mean "$${d[p+1]}"?`});/^[\w.+-]+$/.test(g)&&!a.has(g)&&!c.has(g)&&!/^\d+$/.test(g)&&e.push({...i(u.line,f(u.line,g),g.length),severity:"warning",message:`${g}: command not found (not available in this practice lab)`})}u.type==="for"&&u.words&&u.words.length===1&&/^\d+\.\.\d+$/.test(u.words[0])&&e.push({...i(u.line,f(u.line,u.words[0]),u.words[0].length),severity:"warning",message:`This loops once over the text "${u.words[0]}" \u2014 use {${u.words[0]}} for a range`})}),e}function es(n){let{fs:t,cwd:e}=Ye([n]),s=Et(t),r=[];for(let[i,o]of[...s.entries()].sort((a,c)=>a[0].localeCompare(c[0])))i===_||i==="/tmp"||r.push({path:qe(i),...Fe(o,8)});return{cwd:qe(e),entries:r}}function ts(n){return He(n),Ye([n]),!0}return hn(ns);})();