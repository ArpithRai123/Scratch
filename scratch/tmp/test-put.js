const axios = require('axios');

async function testPut() {
    try {
        // Fetch a product to get a valid ID
        const list = await axios.get('http://localhost:5000/api/products');
        const target = list.data[0];
        console.log(`Original Name: ${target.name}`);

        const updatedData = {
           name: target.name + ' - UPDATED',
           price: 9999,
           description: 'Testing the update route'
        };

        const res = await axios.put(`http://localhost:5000/api/products/${target._id}`, updatedData);
        console.log(`Update Response:`, res.data);
        
        // Re-fetch to confirm persistence
        const verify = await axios.get(`http://localhost:5000/api/products/${target._id}`);
        console.log(`Verified DB Record Name: ${verify.data.name}`);
        console.log(`Verified DB Record Price: ${verify.data.price}`);
    } catch (e) {
        console.log('Error:', e.response ? e.response.data : e.message);
    }
}
testPut();
