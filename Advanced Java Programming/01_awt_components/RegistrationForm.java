import java.awt.*;

public class RegistrationForm extends Frame{
    public static void main(String[] args) {
        RegistrationForm f=new RegistrationForm();
        f.setVisible(true);
        f.setLayout(null);
        f.setTitle("form");
        f.setSize(500,500);
        f.setBackground(Color.YELLOW);

        Label l1=new Label("enter name:");
        l1.setBackground(Color.CYAN);
        l1.setBounds(30,30,70,40);
        f.add(l1);

        TextField t1=new TextField();

        t1.setBounds(130,30,70,40);
        f.add(t1);

        Label l2=new Label("age:");
        l2.setBackground(Color.CYAN);
        l2.setBounds(30,70,70,40);
        f.add(l2);

        CheckboxGroup cg=new CheckboxGroup();
        Checkbox c1=new Checkbox("male",true,cg);
        c1.setBounds(130,70,70,30);
        f.add(c1);
        Checkbox c2=new Checkbox("female",false,cg);
        c2.setBounds(130,90,70,40);
        f.add(c2);

        Label l3=new Label("subject");
        l3.setBackground(Color.CYAN);
        l3.setBounds(30,140,70,40);
        f.add(l3);

        List l=new List();

        l.add("c");
        l.add("c++..");
        l.add("JAva..");
        l.add("python..");
        l.setBounds(130,140,80,40  );
        f.add(l);

        Label l4=new Label("address");
        l4.setBackground(Color.CYAN);
        l4.setBounds(30,200,70,40);
        f.add(l4);

        TextArea ta=new TextArea();
        ta.setBounds(130,200,100,100);
        f.add(ta);

        Button b1=new Button("submit..");
        b1.setBackground(Color.red);

        b1.setBounds(70,320,70,40);
        f.add(b1);
    }
}
