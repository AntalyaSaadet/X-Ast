# Benek'in Bahçesi

3. sınıf için matematik ve İngilizce çalışma sayfası.

- İlerleme kullanılan cihazın tarayıcısında durur. Aile hesabıyla giriş yapılırsa cihazlar arasında Firebase üzerinden eşitlenir.
- Çocuğun adı, anne baba şifresi ve ses kayıtları cihazdan çıkmaz.
- `firestore.rules` yalnızca tek aile hesabına izin verir. Yayındaki kuralda `AILE_UID` yerine o hesabın kimliği yazar.
- Sayfadaki Firebase anahtarı gizli değildir, yalnızca projeyi gösterir. Veriyi kurallar korur.

Yazı tipi: Andika (SIL Open Font License 1.1). İngilizce sesler: Kokoro-82M (Apache 2.0).
