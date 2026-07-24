// Membuat Promise
const ambilData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true;
            if (success) {
                resolve({ data: "Data berhasil" });
            } else {
                reject(new Error("Gagal mengambil data"));
            }
        }, 2000);
    });
};

// Menggunakan Promise
ambilData()
    .then(result => console.log(result))
    .catch(error => console.error(error))
    .finally(() => console.log("Selesai"));

// Promise.all
Promise.all([fetchData1(), fetchData2()])
    .then(([data1, data2]) => {  });

// Promise.race
Promise.race([request1(), request2()])
    .then(fastest => {  });