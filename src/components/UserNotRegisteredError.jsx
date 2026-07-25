import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UserNotRegisteredError() {
  return (
    <main className="private-gate">
      <p className="private-gate__label">Private workspace</p>
      <h1>This account does not have access.</h1>
      <p>
        Confirm that you signed in with the account connected to the engagement.
        If access still looks wrong, email{' '}
        <a href="mailto:orders@operator.ink">orders@operator.ink</a>.
      </p>
      <Link to="/" className="private-gate__back">
        <ArrowLeft aria-hidden="true" />
        Return to Operator.ink
      </Link>
    </main>
  );
}
