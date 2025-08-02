import Link from "next/link";
import { useRouter } from 'next/navigation';
export default function Page() {
    const router = useRouter();
    const handleLogout = () => {
        localStorage.removeItem('email');
        localStorage.removeItem('password');
        router.push('/Signup_page');
    };

    return (

        <header className="mb-5" style={{
            position: 'sticky', top: 0, zIndex
                : 4, backgroundColor: 'black'
        }}>
            <nav className="navbar navbar-expand-lg"

            >
                <div className="container-fluid">
                    <p className="navbar-brand text-light" href="#">CnEL India</p>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                </div>
                <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className="navbar-nav">
                        <button className="btn text-light" onClick={handleLogout}
                        >Logout</button>
                    </div>

                </div>
            </nav>
        </header>
    );
}