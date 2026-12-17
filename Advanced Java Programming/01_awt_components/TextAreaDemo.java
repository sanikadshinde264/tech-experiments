import java.awt.*;
class TextAreaDemo extends Frame{
    public static void main(String args[]){
        TextAreaDemo f1=new TextAreaDemo();
        CheckboxGroup cbg =new CheckboxGroup();
        Checkbox c1=new Checkbox("Male",cbg,false);
        Checkbox c2=new Checkbox("Female",cbg,false);
        c1.setBounds(200, 100, 50, 10);
        c2.setBounds(200, 150, 50, 10);
        f1.add(c1);
        f1.add(c2);
        Button b1=new Button("Java");
        Button b2=new Button("C++");
        Button b3=new Button("C");
        f1.setSize(500, 500);
        b1.setBounds(200,200 , 100, 50);
        b2.setBounds(200,250,100,50);
        b3.setBounds(200,300 , 100, 50);
        f1.add(b1);
        f1.add(b2);
        f1.add(b3);
        f1.setLayout(null);
        TextArea t1=new TextArea("Enter your name",10,10,Scrollbar.VERTICAL);
        t1.setBounds(200, 350, 100, 100);
        f1.add(t1);
        f1.setVisible(true);
        f1.setBackground(Color.red);
    }
}
