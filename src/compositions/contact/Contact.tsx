import { Section } from "@/components/section/Section";
import classes from "./Contact.module.scss";
import { ContactIntro } from "./intro/ContactIntro";

const Contact = () => {
	return (
		<Section className={classes.root} styles={{ innerClass: classes.inner }}>
			<ContactIntro />
		</Section>
	);
};

export default Contact;
