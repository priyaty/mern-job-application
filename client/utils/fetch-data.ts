export async function fetchData(url: string) {
    try {
      // Send a GET request to the specified URL
      const response = await fetch(url);
  
      // Check if the request was successful
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
  
      // Parse the JSON data from the response
      const data = await response.json();
  
      // Return the data
      return data;
    } catch (error) {
      // Log any errors that occur
      console.error('Error fetching data:', error);
      return error;
    }
}