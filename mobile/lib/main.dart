import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

const url = String.fromEnvironment('SUPABASE_URL');
const key = String.fromEnvironment('SUPABASE_KEY');
const teal = Color(0xff007662);
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  if (url.isNotEmpty && key.isNotEmpty) {
    await Supabase.initialize(url: url, anonKey: key);
  }
  runApp(MaterialApp(
    title: 'ضامن', debugShowCheckedModeBanner: false,
    locale: const Locale('ar'), supportedLocales: const [Locale('ar')],
    localizationsDelegates: GlobalMaterialLocalizations.delegates,
    theme: ThemeData(colorSchemeSeed: teal, useMaterial3: true),
    home: const Market(),
  ));
}

class Market extends StatefulWidget {
  const Market({super.key});
  @override
  State<Market> createState() => _MarketState();
}
class _MarketState extends State<Market> {
  String query = '';
  String country = 'كل الدول';
  bool favorites = false;
  final saved = <String>{};
  Future<List<dynamic>> load() async {
    if (url.isNotEmpty && key.isNotEmpty) {
      return await Supabase.instance.client.from('campaigns').select().eq('published',true);
    }
    return jsonDecode(await rootBundle.loadString('assets/demo.json')) as List<dynamic>;
  }
  late final items = load();
  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('ضامن',style: TextStyle(fontWeight: FontWeight.bold,color: teal))),
    bottomNavigationBar: NavigationBar(selectedIndex: favorites ? 1 : 0,
      onDestinationSelected: (i)=>setState(()=>favorites=i==1),
      destinations: const [
        NavigationDestination(icon: Icon(Icons.explore_outlined),label:'الفرص'),
        NavigationDestination(icon: Icon(Icons.bookmark_border),label:'المحفوظات'),
      ]),
    body: FutureBuilder<List<dynamic>>(future: items,builder:(context,snapshot){
      if(snapshot.hasError) return const Center(child: Text('تعذر تحميل الفرص'));
      if(!snapshot.hasData) return const Center(child:CircularProgressIndicator());
      final list = snapshot.data!.where((p)=>
        (!favorites || saved.contains(p['slug'])) &&
        (country=='كل الدول'||p['country']==country) && [p['title'],p['sector'],p['city'],p['country']].join(' ').contains(query)).toList();
      return ListView(padding: const EdgeInsets.all(16), children:[
        const Text('شراكتك تبدأ من هنا',style:TextStyle(fontSize:22,fontWeight:FontWeight.bold)),
        const Text('نسخة تجريبية · رأس المال والعوائد غير مضمونة'),
        const SizedBox(height:16),
        TextField(onChanged:(s)=>setState(()=>query=s.trim()),decoration:const InputDecoration(
          prefixIcon:Icon(Icons.search),hintText:'ابحث عن مشروع أو قطاع',border:OutlineInputBorder())),
        Wrap(spacing:6,children:[for(final c in ['كل الدول','السعودية','فلسطين','الأردن'])
          ChoiceChip(label:Text(c),selected:country==c,onSelected:(_)=>setState(()=>country=c))]),
        if(list.isEmpty) const Center(child:Text('لا توجد فرص مطابقة')),
        for(final p in list) Card(clipBehavior:Clip.antiAlias,margin: const EdgeInsets.only(top:18),
          child: Column(crossAxisAlignment:CrossAxisAlignment.stretch,children:[
            Image.asset("assets/${p['photo']}.webp",height:155,fit:BoxFit.cover),
            ListTile(title:Text(p['title']),subtitle:Text("${p['sector']} · ${p['city']}، ${p['country']}"),
              trailing:IconButton(icon:Icon(saved.contains(p['slug'])?Icons.bookmark:Icons.bookmark_border),
                onPressed:()=>setState((){if(!saved.remove(p['slug'])) saved.add(p['slug']);}))),
            Padding(padding: const EdgeInsets.symmetric(horizontal:16),child:LinearProgressIndicator(value:p['percent']/100,color:teal)),
            ExpansionTile(title:Text("${p['percent']}% من ${p['goal']} ${p['currency']}" ),
              childrenPadding: const EdgeInsets.all(16),children:[
                Text(p['summary']),
                Text("الحصة ${p['equity']}% · الحد الأدنى ${p['minimum']} ${p['currency']}" ),
              ]),
          ])),
      ]);
    }),
  );
}
