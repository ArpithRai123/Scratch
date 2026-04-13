const axios = require('axios');
const FormData = require('form-data'); // Needs npm form-data in tmp

async function testPutFormData() {
    try {
        const list = await axios.get('http://localhost:5000/api/products');
        const target = list.data[0];
        console.log(`Original DB Record Name: ${target.name}`);

        const form = new FormData();
        form.append('name', target.name + ' FORMDATA TEST');
        form.append('price', 8888);
        form.append('description', 'Testing multipart PUT update');
        form.append('category', target.category);

        const res = await axios.put(`http://localhost:5000/api/products/${target._id}`, form, {
            headers: form.getHeaders()
        });
        
        console.log(`Update Response Name: ${res.data.name}`);
        
        // Re-fetch to confirm persistence
        const verify = await axios.get(`http://localhost:5000/api/products/${target._id}`);
        console.log(`Verified DB Record Name: ${verify.data.name}`);
    } catch (e) {
        console.log('Error:', e.response ? e.response.data : e.message);
    }
}
testPutFormData();
