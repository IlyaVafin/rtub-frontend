export async function $fetch(path, method='GET',body={} ) {
    const url = new URL(`http://localhost:8000/api-rtub/${path}`)

    let headers = {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
    }

    if(method == 'GET') {
        url.search = new URLSearchParams(body);
        body = null;
    }

    return handleResponse(await fetch(url, {headers, method, body}));
}

async function handleResponse(response) {
      if(response.status == 200 || response.status < 400) {
          try {
              const data = await response.json();
              if (data.data) return data.data
              return data
          } catch(e) {
              return true
          }
      }
      if(response.status >= 400 && response.status < 500) {
          const data = await response.json();
          const messages = []
          if(data?.message) messages.push(data?.message)
          if(data?.errors) messages.push(Object.values(data?.errors))

          return {error: true, ...data}
      }
      const form = document.querySelector('form')
    const el = document.createElement('div')
    el.innerHTML = "server error"
    el.classList.add('text-danger')
    form.appendChild(el)
    return {error: true}
}