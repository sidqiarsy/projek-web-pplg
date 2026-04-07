        let transaksi = []
        let index = -1

    function tambah(){
        let id = Math.floor(Math.random()*1000)
        let nama = document.getElementById('nama').value
        let tipe = document.getElementById('tipe').value
        let jumlah = Number(document.getElementById('jumlah').value)
        let tanggal = document.getElementById('tanggal').value

        nama = nama.toUpperCase()

        let data = {
            id:id,
            nama:nama,
            tipe:tipe,
            jumlah:jumlah,
            tanggal:tanggal
        }


        if (nama === "" || jumlah === "" || tanggal === ""){
            alert("data belum lengkap!")
            return
        } 

        if(index == -1){
            transaksi.push(data)
        }else{
            transaksi[index] = data
            index = -1
        }
        tampil()
        document.getElementById("tambah").innerHTML = "Tambah"
        document.getElementById('cancel').style.display = "none"
    }



    function tampil() {
        let list = document.getElementById("output")
        list.innerHTML = ""

        let saldo = 0
        let totalkeluar = 0
        let terbesar = 0

        let jam = new Date().getHours()
        let menit = new Date().getMinutes()

        for(let i = 0; i<transaksi.length; i++) {

        list.innerHTML +=`
        <tr>
            <td>${transaksi[i].id}</td>
            <td>${transaksi[i].nama}</td>
            <td>${transaksi[i].tipe}</td>
            <td>Rp ${transaksi[i].jumlah}</td>
            <td>${transaksi[i].tanggal}</td>
            <td>
                <button onclick="edit(${i})" id = "edit-btn">Edit</button>
                <button onclick="hapus(${i})" id = "hapus-btn">Hapus</button>
            </td>
        </tr>`

        if(transaksi[i].tipe === "pemasukan"){
            saldo += transaksi[i].jumlah
        } else {
            saldo -=  transaksi[i].jumlah
            totalkeluar += transaksi[i].jumlah
            
            if(transaksi[i].jumlah > terbesar){
                terbesar = transaksi[i].jumlah
            }
        }
        }
        document.getElementById("saldo").innerHTML = "Rp " + saldo
        document.getElementById("totalkeluar").innerHTML = "Rp " + totalkeluar
        document.getElementById("terbesar").innerHTML = "Rp " + terbesar
        document.getElementById("waktu").innerHTML = "data diperbaharui terakhir " + jam + ":" + menit
    }


    function edit(i){
        index = i 

        document.getElementById("nama").value = transaksi[i].nama
        document.getElementById("tipe").value = transaksi[i].tipe
        document.getElementById("jumlah").value = transaksi[i].jumlah
        document.getElementById("tanggal").value = transaksi[i].tanggal
        
        document.getElementById('tambah').innerHTML = 'save'
        document.getElementById('judul').innerHTML = 'Edit Transaksi'
        document.getElementById('cancel').style.display = "block"

        
    }

    function cancel(){
        document.getElementById("cancel").style.display = "none"
        document.getElementById('tambah').innerHTML = 'Tambah'
        document.getElementById('judul').innerHTML = 'Tambah Transaksi'

        document.getElementById("nama").value = ""
        document.getElementById("tipe").value = ""
        document.getElementById("jumlah").value = ""
        document.getElementById("tanggal").value = ""

        index = -1
    }

    function hapus(i){
        let konfimasi = confirm("yakin anda mau hapus data ini?")
        if (konfimasi){
            transaksi.splice(i,1)
            tampil()
            return
        }
    }
