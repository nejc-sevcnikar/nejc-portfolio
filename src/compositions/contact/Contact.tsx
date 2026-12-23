import { Section } from "@/components/section/Section";
import classes from "./Contact.module.scss";
import { ContactForm } from "./form/ContactForm";
import { ContactIntro } from "./intro/ContactIntro";

const Contact = () => {
	return (
		<Section className={classes.root} styles={{ innerClass: classes.inner }}>
			<ContactIntro />
			<ContactForm />
		</Section>
	);
};

export default Contact;
