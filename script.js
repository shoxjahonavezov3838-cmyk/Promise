let promise = new Promise((resolve, reject) => {
  let muvaffaqiyat = true;

  if (muvaffaqiyat) {
    resolve("Bajarildi");
  } else {
    reject("Xatolik");
  }
});

promise
  .then(result => console.log(result))
  .catch(error => console.log(error));