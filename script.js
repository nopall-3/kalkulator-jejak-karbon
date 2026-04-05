function hitungJejakKarbon() {
    let kategori = document.getElementById("kategori").value;
    let jumlah = document.getElementById("jumlah").value;
    let barang = document.getElementById("barang").value;
    let jejakKarbon = 0;
    let jumlahPemakaian = 0;

    
    if (jumlah > 1) {
        jumlahPemakaian *= 2;
    }else if (kategori == "ac") {
        jejakKarbon = jumlah * 0.8; 
        jumlahPemakaian = barang * 0.8;
    } else if (kategori == "mobil") {
        jejakKarbon = jumlah * 2.3; 
        jumlahPemakaian = barang * 2.3;
    } else if (kategori == "lampu") {
        jejakKarbon = jumlah * 0.1; 
        jumlahPemakaian = barang * 0.1;
    } else if(kategori == "motor") {
        jejakKarbon = jumlah * 3.0;
        jumlahPemakaian = barang * 3.0;
    } else if(kategori == "tv") {
        jejakKarbon = jumlah * 0.15;
        jumlahPemakaian = barang * 0.15;
    } else {
        document.getElementById("hasil").innerText = "Kategori tidak dikenali";
        return;
    }
    
    document.getElementById("hasil").innerText = "Jejak Karbon: " + jejakKarbon.toFixed(2) + " kg CO2, Jumlah Pemakaian: " + jumlahPemakaian.toFixed(2) + " kg CO2";
}