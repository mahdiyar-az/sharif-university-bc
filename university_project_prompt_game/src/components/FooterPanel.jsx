import { Link } from "react-router-dom";

function FooterPanel() {
    return (
        <footer className="bg-slate-900/80 border-t border-slate-800 py-6 w-fill w-full w-1/1 bottom-0">
            <div className="container mx-auto px-4">
                <div className="text-center">
                    <p className="text-slate-400">
                        این سیستم فقط برای اهداف آموزشی طراحی شده است. © ۱۴۰۴
                    </p>
                </div>
            </div>
        </footer>

    );
}

export default FooterPanel;
