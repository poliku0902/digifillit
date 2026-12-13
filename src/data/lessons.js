/**
 * DigiFilLit Lessons Data
 * Madaling magdagdag ng nilalaman para sa Aralin 2, Aralin 3, o mga bagong kabanata rito.
 */

export const LESSONS = [
  {
    id: 'aralin-1',
    number: 1,
    label: 'Aralin 1',
    title: 'Mapanglaw na Gubat',
    subtitle: 'Florante at Laura — Unang Kabanata',
    available: true,
    tuklasSalita: {
      set1: {
        id: 'aralin-1-set-1',
        title: 'Gawain 1: Piliin at I-type ang Kahulugan',
        badge: 'Set 1 • Word Bank + Pag-type',
        instruction:
          'Basahin nang mabuti ang pangungusap. Piliin ang kasingkahulugan ng nakasalungguhit na salita mula sa Word Bank at I-TYPE ito nang tama sa kahon. Isang beses lamang maaaring sumagot sa bawat bilang.',
        items: [
          {
            id: 'a1-s1-q1',
            before:
              'Habang naglalakad ang mga magkakaibigan sa kagubatan, nahirapan silang dumaan dahil maraming ',
            highlight: 'dawag',
            after: ' na tumutubo sa kanilang dinaraanan.',
            choices: ['Bato', 'Tinik', 'Bulaklak', 'Dahon'],
            answer: 'Tinik',
          },
          {
            id: 'a1-s1-q2',
            before: '',
            highlight: 'Nagdurusa',
            after:
              ' si Ana nang malaman niyang lilipat na sa malayong lugar ang kaniyang matalik na kaibigan.',
            choices: ['Masaya', 'Naghihirap', 'Nagagalak'],
            answer: 'Naghihirap',
          },
          {
            id: 'a1-s1-q3',
            before: 'Ang ',
            highlight: 'pagbabalat kayo',
            after:
              ' ng lalaki ay hindi nakatulong upang maitago ang kaniyang tunay na pagkatao at intensiyon.',
            choices: [
              'Pagpapanggap',
              'Pag-amin',
              'Pagpapaliwanag',
              'Pagmamalasakit',
            ],
            answer: 'Pagpapanggap',
          },
          {
            id: 'a1-s1-q4',
            before: '',
            highlight: 'Kalunos-lunos',
            after:
              ' ang sinapit ng pamilya dahil sa sunod-sunod na pagsubok na kanilang pinagdaanan.',
            choices: ['Masaya', 'Kahanga-hanga', 'Kaawa-awa', 'Nakakatuwa'],
            answer: 'Kaawa-awa',
          },
          {
            id: 'a1-s1-q5',
            before: 'Ang ',
            highlight: 'pagtataksil',
            after:
              ' ng isang kaibigan ay nagdudulot ng sakit ng damdamin dahil hindi niya tinupad ang tiwalang ibinigay sa kaniya.',
            choices: [
              'Pagmamahal',
              'Paglililo',
              'Pagkakaibigan',
              'Pagtutulungan',
            ],
            answer: 'Paglililo',
          },
        ],
      },
      set2: {
        id: 'aralin-1-set-2',
        title: 'Gawain 2: Ayusin ang Ginulong Salita',
        badge: 'Set 2 • Ginulong Salita',
        instruction:
          'Ayusin ang mga ginulong letra upang mabuo ang tamang salita mula sa Aralin 1 batay sa ibinigay na pahiwatig. I-type ang nabuong salita sa kahon. Isang beses lamang maaaring sumagot sa bawat bilang.',
        items: [
          {
            id: 'a1-s2-q1',
            scrambled: 'W A D A G',
            clue: 'Matitinik na baging at halaman na tumutubo sa masukal na kagubatan.',
            answer: 'DAWAG',
          },
          {
            id: 'a1-s2-q2',
            scrambled: 'G N A P L A W',
            clue: 'Damdaming puno ng kalungkutan at katahimikan sa madilim na paligid.',
            answer: 'PANGLAW',
          },
          {
            id: 'a1-s2-q3',
            scrambled: 'L A K U S A M',
            clue: 'Madamo, makapal ang halaman, at mahirap daanan na gubat.',
            answer: 'MASUKAL',
          },
          {
            id: 'a1-s2-q4',
            scrambled: 'S O P A G',
            clue: 'Tali o pagkakabigkis sa katawan ni Florante sa malaking punong higera.',
            answer: 'GAPOS',
          },
          {
            id: 'a1-s2-q5',
            scrambled: 'G N A L N I L',
            clue: 'Panloloko o pandarayang ginawa kay Florante sa pamamagitan ng pagtataksil.',
            answer: 'LINLANG',
          },
        ],
      },
    },
    panTitikAn: {
      title: 'Aralin 1: Mapanglaw na Gubat',
      instruction:
        'Basahin nang mabuti ang buod ng kabanata. Pindutin ang bawat naka-highlight na salita at ibigay ang sarili mong kahulugan. Lahat ng iyong sagot ay itatala sa Resulta.',
      /**
       * Segments render the exact summary from DIGIFILLIT.docx.
       * Highlighted entries become clickable chips that open the "Ibigay mo ang kahulugan ko" prompt.
       */
      segments: [
        {
          type: 'text',
          content:
            'Sa isang madawag na gubat malapit sa kahariang Alberno, matatagpuan ang isang ',
        },
        {
          type: 'word',
          id: 'a1-w1',
          word: 'mala-adonis',
          context:
            '...matatagpuan ang isang mala-adonis na lalaki na nakagapos sa malaking puno.',
        },
        {
          type: 'text',
          content: ' na lalaki na nakagapos sa malaking puno. Ang lalaki ay ang ',
        },
        {
          type: 'word',
          id: 'a1-w2',
          word: 'mandirigmang',
          context:
            'Ang lalaki ay ang mandirigmang si Florante ng kahariang Albanya.',
        },
        {
          type: 'text',
          content:
            " si Florante ng kahariang Albanya. Makinis ang balat na halos hindi nadapuan ng langaw ngunit ngayo'y hindi lamang ang katawan ang sugatan kundi pati ang ",
        },
        {
          type: 'word',
          id: 'a1-w3',
          word: 'nagdurusang',
          context:
            "...hindi lamang ang katawan ang sugatan kundi pati ang nagdurusang kalooban.",
        },
        {
          type: 'text',
          content:
            " kalooban. Madilim at masukal ang kapaligiran at halos hindi nasisikatan ng araw bunga ng malalagong dahon ng matitinik na punong kahoy. Ang huni ng ibon ay kalunos-lunos at higit na nagpapanglaw ng buong paligid. Maraming gumagalang hayop sa gubat tulad ng h'yena't tigre at maging mga syerpe't basilisko. Subalit hindi lamang ang nagbabantang kamatayan ang labis na ipinagdaramdam ni Florante kundi ang kinahantungan ng bayang Albanya na kanyang pinaglingkuran at maging ng ",
        },
        {
          type: 'word',
          id: 'a1-w4',
          word: 'kasintahang',
          context:
            '...kinahantungan ng bayang Albanya na kanyang pinaglingkuran at maging ng kasintahang si Laura.',
        },
        {
          type: 'text',
          content:
            ' si Laura. Nilinlang siya ng mga pagtataksil at pagbabalatkayo.',
        },
      ],
    },
  },
  {
    id: 'aralin-2',
    number: 2,
    label: 'Aralin 2',
    title: 'Malapit Nang Idagdag',
    subtitle: 'Susunod na Kabanata ng Florante at Laura',
    available: false,
  },
  {
    id: 'aralin-3',
    number: 3,
    label: 'Aralin 3',
    title: 'Malapit Nang Idagdag',
    subtitle: 'Susunod na Kabanata ng Florante at Laura',
    available: false,
  },
];
