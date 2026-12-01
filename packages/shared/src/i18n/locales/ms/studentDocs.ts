import type { StudentDocsDict } from '../en/studentDocs'

export const studentDocs: StudentDocsDict = {
  // Surat tawaran — senarai staf
  'sdoc.offer.title': 'Surat tawaran',
  'sdoc.offer.search': 'Cari nama, nombor atau IC',
  'sdoc.col.ic': 'Nombor IC',
  'sdoc.col.start_date': 'Tarikh mula',
  'sdoc.empty.none': 'Tiada pelajar lagi.',
  'sdoc.empty.no_match': 'Tiada pelajar yang sepadan.',
  'sdoc.download_failed': 'Fail tidak dapat disediakan. Cuba lagi.',
  'sdoc.offer.signed': 'Ditandatangani dan dipersetujui',
  'sdoc.offer.not_signed': 'Belum ditandatangani',
  'sdoc.offer.all_statuses': 'Semua status',

  // Surat tawaran — milik pelajar sendiri
  'sdoc.offer.not_ready': 'Surat tawaran anda belum tersedia.',
  'sdoc.offer.pay_first':
    'Surat tawaran anda boleh dimuat turun selepas anda membuat bayaran.',
  'sdoc.offer.go_to_billing': 'Pergi ke bil',
  'sdoc.offer.save_and_download': 'Simpan dan muat turun',
  'sdoc.offer.ic_required': 'Masukkan nombor IC anda.',
  'sdoc.offer.address_required': 'Masukkan alamat peribadi anda.',
  'sdoc.offer.signature': 'Tandatangan',
  'sdoc.offer.sign_again': 'Tandatangan semula',
  'sdoc.offer.signed_on': 'Ditandatangani pada {date}',
  'sdoc.offer.agree':
    'Saya telah membaca dan bersetuju dengan terma dan syarat di atas.',
  'sdoc.offer.signature_required': 'Tandatangan dalam kotak yang disediakan.',
  'sdoc.offer.agree_required':
    'Tandakan kotak untuk bersetuju dengan terma dan syarat.',

  // PDF yang dimuat naik pelajar — dikongsi salinan IC dan surat pengesahan
  'sdoc.file.uploaded': 'Dimuat naik',
  'sdoc.file.not_uploaded': 'Belum dimuat naik',
  'sdoc.file.choose': 'Muat naik PDF',
  'sdoc.file.replace': 'Ganti PDF',
  'sdoc.file.upload_again': 'Muat naik semula',
  'sdoc.file.too_large': 'Fail melebihi {max} MB.',
  'sdoc.file.uploaded_on': 'Dimuat naik pada {date}',

  // Salinan kad pengenalan
  'sdoc.ic.title': 'Salinan kad pengenalan',
  'sdoc.ic.pdf_only': 'Muat naik salinan kad pengenalan anda sebagai fail PDF.',

  // Surat Pengesahan Tempoh Bekerja
  'sdoc.employment.title': 'Surat Pengesahan Tempoh Bekerja',
  'sdoc.employment.pdf_only':
    'Muat naik Surat Pengesahan Tempoh Bekerja anda sebagai fail PDF.',

  // Surat Pengesahan Tempoh Bekerja — semakan admin, dan apa yang pelajar baca
  'sdoc.review.pending': 'Menunggu semakan',
  'sdoc.review.accepted': 'Diterima',
  'sdoc.review.rejected': 'Ditolak',
  'sdoc.review.accepted_by': 'Diterima oleh {name}',
  'sdoc.review.rejected_by': 'Ditolak oleh {name}',
  'sdoc.review.accepted_auto': 'Diterima secara automatik',
  'sdoc.review.accept': 'Terima',
  'sdoc.review.reject': 'Tolak…',
  'sdoc.review.reject_title': 'Tolak surat {name}',
  'sdoc.review.note': 'Nota kepada pelajar',
  'sdoc.review.note_required': 'Tulis sebab surat ini ditolak.',
  'sdoc.review.reject_confirm': 'Tolak dan maklumkan',

  // Surat KWSP (Surat Pengesahan Pendaftaran Pelajar) — bahagian staf
  'sdoc.kwsp.title': 'Surat KWSP',
  'sdoc.kwsp.not_created': 'Belum dicipta',
  'sdoc.kwsp.created': 'Dicipta',
  'sdoc.kwsp.created_on': 'Dicipta pada {date}',
  'sdoc.kwsp.applied': 'Telah memohon',
  'sdoc.kwsp.applied_on': 'Dimohon pada {date}',
  'sdoc.kwsp.empty': 'Belum ada permohonan atau surat KWSP.',
  'sdoc.kwsp.create_title': 'Cipta surat KWSP',
  'sdoc.kwsp.create_count': 'Cipta ({count})',
  'sdoc.kwsp.download_count': 'Muat turun ({count})',
  'sdoc.kwsp.remove_count': 'Buang ({count})',
  'sdoc.kwsp.download_dated': 'Muat turun dengan tarikh…',
  'sdoc.kwsp.letter_date': 'Tarikh surat',
  'sdoc.select_all': 'Pilih semua',

  // Permohonan KWSP — pelajar memohon surat; tajuknya ialah tajuk navigasi
  'sdoc.kwsp_app.description':
    'Mohon surat pengesahan pendaftaran daripada akademi untuk pengeluaran KWSP anda.',
  'sdoc.kwsp_app.apply': 'Mohon',
  'sdoc.kwsp_app.applying': 'Memohon…',
  'sdoc.kwsp_app.withdraw': 'Tarik balik',
  'sdoc.kwsp_app.withdrawing': 'Menarik balik…',
  'sdoc.kwsp_app.not_applied': 'Belum memohon',
  'sdoc.kwsp_app.in_review': 'Dalam semakan',
  'sdoc.kwsp_app.approved': 'Diluluskan',

  // Surat pemulangan KWSP (Surat Pemulangan Bayaran Yuran Pengajian)
  'sdoc.refund.title': 'Surat pemulangan KWSP',
  'sdoc.refund.empty': 'Belum ada pelajar yang memohon KWSP.',
  'sdoc.refund.awaiting_transfer': 'Menunggu pemulangan',
  'sdoc.refund.awaiting_signature': 'Menunggu tandatangan',
  'sdoc.refund.signed': 'Ditandatangani',
  'sdoc.refund.reference': 'No. rujukan KWSP',
  'sdoc.refund.date': 'Tarikh pemulangan',
  'sdoc.refund.bank': 'Bank',
  'sdoc.refund.account': 'No. akaun',
  'sdoc.refund.from_kwsp': 'Diterima daripada KWSP (RM)',
  'sdoc.refund.transaction': 'No. rujukan transaksi',
  'sdoc.refund.fee': 'Yuran kursus',
  'sdoc.refund.paid': 'Dibayar oleh pelajar',
  'sdoc.refund.unreceipted': 'Pindahan bank tanpa resit, tidak dikira',
  'sdoc.refund.amount': 'Pemulangan',
  'sdoc.refund.sign': 'Tandatangan dan sahkan penerimaan',
  'sdoc.refund.remove_title': 'Buang surat pemulangan ini?',
  'sdoc.refund.remove_body':
    'Surat pemulangan {name} dan tandatangan padanya akan dibuang. Tindakan ini tidak boleh dibatalkan.',
}
