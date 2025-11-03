// menambah libary firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js'

// menambah/mengimpor library firestore 
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  query,
  orderBy
  } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js'
// menambah konfigurasi 
const firebaseConfig = {
     apiKey: "AIzaSyBYPy8dovzOosTR1WsNv8o_AlG9RGuR6F0",
    authDomain: "insancemerlang-81dac.firebaseapp.com",
    projectId: "insancemerlang-81dac",
    storageBucket: "insancemerlang-81dac.firebasestorage.app",
    messagingSenderId: "1037798622671",
    appId: "1:1037798622671:web:70296136148c33acc2beba"
};

// insialisasi firebase 
const app = initializeApp(firebaseConfig);

// insialiasi firestore
const db = getFirestore (app)

// fungsi untuk menyimpan data ke firestore
export async function tambahData () {
    try {
        // menyimpan data ke firestore
        const referensiDokumen = await addDoc(collection(db, "siswa"),
            {
                nama: 'Agus',
                kelas: 'XI RPL'
            }
        )

        // menampilkan pesan berhasil
        console.log('Berhasil menambah data siswa')
    } catch (error) {
        // menampilkan pesan error
        console.log(error)
    }
}

// fungsi untuk mengambil data siswa dari firestore 
export async function daftarSiswa () {
    // referensi ke daftar dokumen siswa 
    const refDokumen = collection(db, "siswa")
    
    // melakukan permintaan atau query ke referensi daftar dokumen 
    const kueri = query(refDokumen, orderBy("nama"))
    // menampung data cuplikan kueri 
    const cuplikanKueri = await getDocs(kueri)
    // tampung hasil kueri 
    let hasilKueri = []
    
    // loop cuplikan kueri,simpan ke variabel hasil kueri 
    cuplikanKueri.forEach((dokumen)=> {
        hasilKueri.push({
            nama: dokumen.data().nama,
            kelas: dokumen.data ().kelas
            
            
        })
    })
    
    // kembalikan nilai daftar siswa ke pemanggil fungsi 
    return hasilKueri
}