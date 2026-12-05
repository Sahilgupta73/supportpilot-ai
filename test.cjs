const assert=require('node:assert/strict')
const elements={}
global.document={getElementById:id=>elements[id]??={close(){},showModal(){}}}
global.location={protocol:'file:'}
global.localStorage={getItem(){},setItem(){}}
eval(require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+
`;(async()=>{
await ask('Can I get a refund?')
assert.equal(state.logs[0][1].refs[0],0)
openForm(true);$('note').value='Damaged';submitTicket(true)
assert.equal(state.tickets.length,1)
toggle(0);assert.equal(state.tickets[0].status,'Resolved')
choose(2);submitTicket(true);assert.equal(state.tickets.length,1)
choose(1);await ask('Track order');assert.match(state.logs[1][1].text,/Expected in 2 days/)
go(4);assert.match($('view').innerHTML,/Resolved tickets/)
console.log('Passed')
})()`)

