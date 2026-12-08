import { renderBreadcrumb } from './breadcrumb';
import { breadcrumbArgs, breadcrumbArgTypes, breadcrumbProps } from './breadcrumb-arg-types';

const render = (args) => renderBreadcrumb({ breadcrumb: breadcrumbProps(args) });

export default {
  id: 'breadcrumb',
  title: 'DSCD/Component/Breadcrumb',
  render: render,
  argTypes: breadcrumbArgTypes,
  args: breadcrumbArgs
};

export const BreadcrumbStory = {
  tags: ['autodocs'],
  args: {}
};
