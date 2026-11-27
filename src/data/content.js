import { CreditCard, MapPin, Search, Settings2, Upload } from 'lucide-react';

export const liveSite = 'https://sprinto-spr-student.vercel.app/order';

export const workflowSteps = [
  {
    id: 'upload',
    number: '01',
    title: 'Upload documents',
    tag: 'Start here',
    icon: Upload,
    description:
      'Add the files you need printed. Sprinto keeps the first step focused on getting your documents into one simple order.',
    points: [
      'PDF, JPG and PNG files are supported',
      'Add up to 10 files in a single order',
      'Review every selected file before you continue',
    ],
    outcome: 'Your documents are ready for print settings.',
    images: [{ src: '/screenshots/02-upload-selected.png', label: 'Files selected for printing' }],
  },
  {
    id: 'settings',
    number: '02',
    title: 'Configure print settings',
    tag: 'Make it yours',
    icon: Settings2,
    description:
      'Set the print preferences for your documents so every copy comes out exactly the way you need it.',
    points: [
      'Choose how many copies you need',
      'Select single-sided or double-sided printing',
      'Set portrait or landscape orientation',
    ],
    outcome: 'Your print preferences are saved with the order.',
    images: [{ src: '/screenshots/03-print-settings.png', label: 'Print settings screen' }],
  },
  {
    id: 'review',
    number: '03',
    title: 'Review order and payment',
    tag: 'Check the details',
    icon: CreditCard,
    description:
      'See your order summary before paying. Confirm the files, print settings and final amount in one clear view.',
    points: [
      'Review your files, settings and order total',
      'Apply a promo code if you have one',
      'Continue to secure checkout powered by Razorpay',
    ],
    outcome: 'You know exactly what you are paying for.',
    images: [{ src: '/screenshots/04-payment-summary.png', label: 'Order and payment summary' }],
  },
  {
    id: 'pickup',
    number: '04',
    title: 'Choose pickup location',
    tag: 'Pick your point',
    icon: MapPin,
    description:
      'Add your contact details, pick the campus location that works best for you and complete the payment.',
    points: [
      'Enter your name and mobile number',
      'Select a convenient campus pickup point',
      'Pay securely using UPI or a card',
    ],
    outcome: 'Your order is placed and linked to your pickup point.',
    images: [{ src: '/screenshots/04-payment-summary.png', label: 'Details, pickup and payment screen' }],
  },
  {
    id: 'status',
    number: '05',
    title: 'Track order status',
    tag: 'Stay in the loop',
    icon: Search,
    description:
      'Open Order Status from the Sprinto website to follow your order and know when your prints are ready.',
    points: [
      'Find Order Status in the website header',
      'Check where your order is in the process',
      'Collect your prints from the selected pickup point',
    ],
    outcome: 'You collect your prints with confidence.',
    images: [],
  },
];

export const features = [
  {
    icon: 'layers',
    title: 'Multiple files, one order',
    description: 'Upload up to 10 PDF, JPG or PNG files together.',
  },
  {
    icon: 'settings',
    title: 'Print your way',
    description: 'Set copies, sides and orientation for each file.',
  },
  {
    icon: 'card',
    title: 'Easy checkout',
    description: 'Review the bill, add your details and pay online.',
  },
  {
    icon: 'pin',
    title: 'Campus pickup',
    description: 'Choose where you want to collect your prints.',
  },
  {
    icon: 'search',
    title: 'Order status',
    description: 'Check the progress of your order from the website.',
  },
  {
    icon: 'shield',
    title: 'Payment security',
    description:
      'Payments are powered by Razorpay; card and UPI details are not stored by Sprinto, as stated on checkout.',
  },
];

export const infoPages = [
  {
    title: 'About Sprinto',
    description: 'A campus printing service designed for students, by students.',
    icon: 'sparkles',
  },
  {
    title: 'Contact and support',
    description: 'Find the support email, phone number, campus address and working hours.',
    icon: 'mail',
  },
  {
    title: 'Privacy policy',
    description:
      'Understand how personal information, uploaded documents and payment details are handled.',
    icon: 'shield',
  },
  {
    title: 'Terms and conditions',
    description: 'Review service usage, payments, pickup timelines and file responsibilities.',
    icon: 'file',
  },
];
