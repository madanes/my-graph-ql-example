async function fetchGreeting() {
    const response = await fetch('http://localhost:4000/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            query: `
            query {
                greeting
            }
        `,
        }),
    });
    const body = await response.json();
    console.log(body.data.greeting);
    return body.data.greeting;
} 
fetchGreeting().then((greeting)=>{
    console.log("in fetch response",greeting);
    document.getElementById('greeting').textContent = greeting;
});
       