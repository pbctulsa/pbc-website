export const christmasEvents = [
  {
    id: 'christmas-thangkou',
    title: 'Christmas Thangkou',
    theme: 'The Greatest Love — John 3:16',
    date: 'Sunday, December 6, 2026',
    time: '1:00–4:00 PM (two sessions)',
    end: '2026-12-06T16:00:00-06:00',
    venue: 'Peniel Baptist Church',
    address: '2140 S 67th E Ave., Tulsa, OK 74129',
    notice: 'No 11:00 AM service on this day.',
    description: 'PBC Worship Team presents Advent Christmas.',
    program: [
      'Praise and Worship — Worship Team',
      'Memory Verse — Nengboi Manlun, Sasang Simte, Boineng, Kimberly and Jenica Touthang',
      'Christmas Medley — Journey',
      'Special Song — Ms. Vivian and Charmzing',
      'Christmas Story — PBC Kids',
      'Holy Night — Hannah Tuboi',
      'Special Performance — Mr. Silas Manlun and Diamond Touthang',
      'Christmas to Me — Lhingneo, Haley, Nanu, Mangsian, Tong, Hannah and Sesem',
      'Vote of Thanks — Joseph Touthang',
      'Closing Prayer — Rev. Pastor Seikam Touthang',
      'Second session: Lenkhom with Christmas Committee'
    ]
  },
  {
    id: 'joint-christmas-carol',
    title: 'Joint Christmas Carol & Fellowship',
    theme: 'O Come, Let Us Adore Him — Christ the Lord',
    date: 'Saturday, December 12, 2026',
    time: '6:00–9:00 PM',
    end: '2026-12-12T21:00:00-06:00',
    venue: 'Southwood Baptist Church',
    address: '4020 S 102nd E Ave., Tulsa, OK',
    notice: '',
    description: 'Peniel Baptist Church and Kuki Worship Service - Tulsa invite you to come together in faith, joy and love as we celebrate the coming of our Savior. Host: Gl. Lun.',
    program: [
      'Praise and Worship',
      'Lemna Thusei — Pa Seilal, Chairman KWS',
      'Special No. — Peniel women team',
      'Tidings of Love — Rev. Dr. Seikam',
      'Special No. — KWS Women team',
      'Tidings of Peace — Rev. Dr. Shokhothang',
      'Special No. — Nu. Hevei',
      'Tidings of Joy and Comfort — Rev. Seiboi',
      'Mipi lenkhom',
      'Vote of thanks — Pr. Ginneo',
      'Prayer of Thanksgiving and Benediction — Rev. Dr. Hegin'
    ]
  }
];

export function upcomingChristmasEvents(now = Date.now()) {
  return christmasEvents.filter(event => now < Date.parse(event.end));
}
