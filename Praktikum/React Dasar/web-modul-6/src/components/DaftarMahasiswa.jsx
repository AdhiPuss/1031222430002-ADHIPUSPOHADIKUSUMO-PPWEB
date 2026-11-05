import React from 'react'
import CardMahasiswa from './CardMahasiswa'

function DaftarMahasiswa() {
    const mahasiswa=[
        {id: 1, nama: "Adhi", nim: "1031222430002"},
        {id: 2, nama: "Puspo", nim: "1031222430002"},
        {id: 3, nama: "Hadikusumo", nim: "1031222430002"},
    ]
  return (
    <div>
      {mahasiswa.map((mhs) => (
        <CardMahasiswa key={mhs.id} nama={mhs.nama} nim={mhs.nim}/>
      ))}
    </div>
  )
}

export default DaftarMahasiswa