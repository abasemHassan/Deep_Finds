const key = process.env.ZIPTAX_API_KEY;

export async function getTaxRate(zip) {
  const url = `https://api.zip-tax.com/request/v60?key=${key}&postalcode=${zip}&country=US`;

  fetch(url)
    .then(res => {
        try{
            
        }
        catch (error) {
          throw new Error(`Error fetching tax rate: ${error.message}`);
        }
    } 
  // 1. fetch the URL
  // 2. check res.ok — same pattern as your React code
  // 3. parse JSON and return the total rate field you found in step 3
}