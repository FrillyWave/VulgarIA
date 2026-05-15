const compareBtn = document.getElementById('compareBtn');

compareBtn.addEventListener('click', async () => {

  const article1 = document.getElementById('article1').value;
  const article2 = document.getElementById('article2').value;

  const response = await fetch(
    'http://localhost:3000/articles/compare',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        articleIds: [
          Number(article1),
          Number(article2)
        ]
      })
    }
  );

  const data = await response.json();

  displayResult(data);
});