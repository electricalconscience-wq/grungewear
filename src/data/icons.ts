import { GrungeIcon } from '../types';

export const grungeIcons: GrungeIcon[] = [
  {
    id: 'kurt',
    name: 'Kurt Cobain',
    band: 'Nirvana',
    tagline: '"I\'d rather be hated for who I am than loved for who I\'m not."',
    description: 'The king of grunge. Kurt made thrift store fashion into a movement. Red flannel over a striped tee, ripped jeans, beat-up Chucks, oversized sunglasses. He dressed like he didn\'t care — and that\'s exactly why everyone wanted to dress like him.',
    signaturePieces: 'Red flannel, striped tees, Converse Chuck Taylors, oversized cardigan, ripped 501s',
    colorHex: '#FF4444',
  },
  {
    id: 'layne',
    name: 'Layne Staley',
    band: 'Alice in Chains',
    tagline: '"My diaries are just filled with black."',
    description: 'The dark prince of Seattle. Layne\'s style was heavier, darker, more tortured. Black everything — thermals, combat boots, chokers, ripped black jeans. Where Kurt was casual, Layne was haunting.',
    signaturePieces: 'Black thermals, combat boots, choker necklaces, ripped black jeans, beanies',
    colorHex: '#8B00FF',
  },
  {
    id: 'eddie',
    name: 'Eddie Vedder',
    band: 'Pearl Jam',
    tagline: '"I\'m not a very good-looking guy."',
    description: 'Pacific Northwest lumberjack energy. Eddie dressed like your cool uncle who lives in a cabin. Green flannel, corduroy, cargo shorts on stage, Doc Martens. Authentic workwear before it was cool.',
    signaturePieces: 'Green flannel, corduroy jacket, cargo shorts, Doc Martens, beanie',
    colorHex: '#228B22',
  },
  {
    id: 'chris',
    name: 'Chris Cornell',
    band: 'Soundgarden',
    tagline: '"I think you have to find the humanity in the character."',
    description: 'The most beautiful man in rock. Chris had range — leather jackets, band tees, aviators, sometimes shirtless. He brought a rockstar swagger to grunge that the others didn\'t have.',
    signaturePieces: 'Leather motorcycle jacket, band tees, aviator sunglasses, dark jeans, boots',
    colorHex: '#CC5500',
  },
];

export function getIconById(id: string): GrungeIcon | undefined {
  return grungeIcons.find(i => i.id === id);
}
