
import { Locale } from '../i18n';

export interface Insight {
  id: string;
  title: Record<Locale, string>;
  body: Record<Locale, string>;
}

export const insights: Insight[] = [
  {
    id: 'memory-reconstruction',
    title: { en: 'Memory is Reconstructed, Not Replayed', id: 'Ingatan Dibangun Kembali, Bukan Diputar Ulang' },
    body: {
      en: 'Memory is not a video recording. Every time you recall an event, your brain actively reconstructs it. This process can introduce errors or incorporate new information, leading to the "Rashomon effect" where memories change over time.',
      id: 'Ingatan bukanlah rekaman video. Setiap kali Anda mengingat suatu peristiwa, otak Anda secara aktif membangunnya kembali. Proses ini dapat memperkenalkan kesalahan atau memasukkan informasi baru, yang mengarah pada "efek Rashomon" di mana ingatan berubah seiring waktu.'
    }
  },
  {
    id: 'attention-impact',
    title: { en: 'Attention Affects Memory Formation', id: 'Perhatian Memengaruhi Pembentukan Ingatan' },
    body: {
      en: 'Attention acts as the gatekeeper for memory. If you are not paying attention to a detail when an event occurs, it is unlikely to be encoded into your long-term memory. Deep focus enhances the quality and durability of the stored memory trace.',
      id: 'Perhatian bertindak sebagai penjaga gerbang untuk ingatan. Jika Anda tidak memperhatikan detail saat suatu peristiwa terjadi, kemungkinan besar detail itu tidak akan dikodekan ke dalam ingatan jangka panjang Anda. Fokus yang dalam meningkatkan kualitas dan daya tahan jejak ingatan yang tersimpan.'
    }
  },
  {
    id: 'recall-alteration',
    title: { en: 'Recall Can Alter Stored Memories', id: 'Mengingat Dapat Mengubah Ingatan yang Tersimpan' },
    body: {
      en: 'The act of remembering is a reconstructive event. By retrieving a memory, you make it malleable and susceptible to modification. This is why repeated recall can sometimes distort the original event rather than simply strengthening it.',
      id: 'Tindakan mengingat adalah peristiwa rekonstruktif. Dengan memanggil kembali ingatan, Anda membuatnya lunak dan rentan terhadap modifikasi. Inilah sebabnya mengapa ingatan yang dipanggil berulang kali terkadang dapat mengubah peristiwa asli alih-alih hanya memperkuatnya.'
    }
  }
];
