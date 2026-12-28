export default(s:string)=>s.replace(/[a-z]/gi,c=>String.fromCharCode(c.charCodeAt(0)^32))
