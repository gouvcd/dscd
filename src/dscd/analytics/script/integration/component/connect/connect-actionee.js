import { ComponentActionee } from '../component-actionee';
import ID from './id';

class ConnectActionee extends ComponentActionee {
  constructor () {
    super(1);
  }

  static get instanceClassName () {
    return 'ConnectActionee';
  }

  init () {
    this.detectInteractionType();
    this.listenActionClick();
  }

  get label () {
    const brand = this.node.querySelector('.cd-connect__brand');
    return (brand && brand.textContent.trim()) || 'connect';
  }

  get component () {
    return ID;
  }
}

export { ConnectActionee };
